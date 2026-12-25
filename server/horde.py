"""Local route recovery and high-ground cooperation for roaming infected."""
import heapq
import math
from collections import deque

LAYER = 1.32
MAX_LAYERS = 5


def position(m):
    return m["x"], m["y"], m["z"]


def plan(start, goal, surface, budget=260):
    """Weighted A* on metre cells, sampled at half steps. Return progress on timeout."""
    x, y, z = start
    gx, gy, gz = goal

    def estimate(i, h, j):
        return math.hypot(gx-x-i, gz-z-j) + 1.6*abs(h-gy)

    origin = (0, 0)
    queue = [(0, 0, origin)]
    cost, heights, via = {origin: 0}, {origin: y}, {}
    best = estimate(0, y, 0), origin
    for _ in range(budget):
        if not queue:
            break
        _, d, p = heapq.heappop(queue)
        if d > cost[p]:
            continue
        i, j = p
        h = heights[p]
        remaining = estimate(i, h, j)
        if remaining < best[0]:
            best = remaining, p
        if remaining < 1.25:
            break
        for a, b in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,1),(1,-1),(-1,-1)):
            q = i+a, j+b
            nd = d + (1.414 if a and b else 1)
            if nd >= cost.get(q, math.inf):
                continue
            mid = surface(x+i+a*.5, z+j+b*.5)
            if mid is None or abs(mid-h) > .43:
                continue
            end = surface(x+q[0], z+q[1])
            if end is None or abs(end-mid) > .43:
                continue
            cost[q], heights[q], via[q] = nd, end, p
            heapq.heappush(queue, (nd + 1.24*estimate(q[0],end,q[1]), nd, q))
    route, p = deque(), best[1]
    while p != origin:
        route.appendleft((x+p[0], z+p[1]))
        p = via[p]
    return route


def steer(m, target, surface, now, state):
    """Follow a short-lived detour only on obstruction. One new search per room tick."""
    x, z = m["x"], m["z"]
    dx, dz = target[0]-x, target[2]-z
    distance = math.hypot(dx,dz)
    route = m.get("_detour")
    if route and (now > m["_until"] or math.dist(m["_goal"], target) > 4):
        route.clear()
    if route:
        while route and math.hypot(route[0][0]-x,route[0][1]-z) < .42:
            route.popleft()
    if not route and distance > 1 and now >= m.get("_probe", 0):
        h = m.get("ground",m["y"])
        m["_probe"] = now+.28
        for n in range(1, min(7, int(distance*2))+1):
            k = n*.5/distance
            step = surface(x+dx*k, z+dz*k)
            if step is None or abs(step-h) > .43:
                if state.get("_planned") == now:
                    m["_probe"] = now
                    break
                state["_planned"] = now
                route = plan((x,m.get("ground",m["y"]),z),target,surface)
                m.update(_detour=route, _until=now+4, _goal=tuple(target), _probe=now+1.1)
                break
            h = step
    if route:
        return route[0][0]-x, route[0][1]-z
    return dx, dz


def towers(state, mobs, targets, routed, now, dt, visible):
    """Form one finite, destructible column per stranded player. No synthetic units."""
    waiting = state.setdefault("_perches", {})
    active = state.setdefault("_columns", {})
    living = {m["id"]:m for m in mobs if not m.get("dead")}
    for pid in list(waiting):
        if pid not in targets:
            del waiting[pid]
    for pid, p in targets.items():
        if pid in routed or not 1.45 < p[1] < 8:
            waiting.pop(pid,None)
            continue
        old, _ = waiting.setdefault(pid,(tuple(p),now))
        if math.hypot(old[0]-p[0],old[2]-p[2]) > 1.55 or abs(p[1]-old[1]) > .52:
            waiting[pid] = tuple(p), now

    for pid, (ids, anchor, start) in list(active.items()):
        # Taking out a support breaks the entire column; it cannot refill in mid-air.
        if (pid not in waiting or waiting[pid][1] > start or
                any(i not in living or living[i].get("_wave") for i in ids) or
                math.dist(position(living[ids[0]]), anchor) > .3 or
                math.hypot(targets[pid][0]-anchor[0], targets[pid][2]-anchor[2]) > 2.1):
            del active[pid]
            if pid in waiting:
                waiting[pid] = tuple(targets[pid]), now+1.5

    for pid,(p,since) in waiting.items():
        if pid in active or now-since < 2.4 or now < state.get("_next_column",0):
            continue
        state["_next_column"] = now+.4
        nearby = sorted((math.hypot(m["x"]-p[0],m["z"]-p[2]),i) for i,m in living.items()
                        if m["type"] in ("infected","sprinter","brute","normal","runner","tank","hopper")
                        and not any(k in m for k in ("_stairs","_stack","_wave"))
                        and not m.get("leap_phase") and m.get("dash_until",0) <= now
                        and m.get("frozen",0) <= now
                        and abs(m.get("ground",m["y"])-m["y"]) < .1)
        for distance,base in nearby:
            if distance > 1.85:
                break
            bottom = position(living[base])
            dy = p[1]-bottom[1]
            count = 1 + math.ceil((dy-.88)/LAYER)
            if dy < 1.48 or count > MAX_LAYERS:
                continue
            top = bottom[0],bottom[1]+(count-1)*LAYER,bottom[2]
            if not visible(bottom,top,.35) or not visible(top,p,.93):
                continue
            ids = [base]
            for _,i in nearby:
                pos = position(living[i])
                if (i!=base and abs(pos[1]-bottom[1]) < .3 and math.dist(pos,bottom)<3.2
                        and visible(pos,bottom,.7) and visible(pos,bottom,.28)):
                    ids.append(i)
                if len(ids)==count:
                    break
            if len(ids)!=count:
                continue
            active[pid]=ids,bottom,now
            for i in ids:
                m=living[i]
                m.pop("_detour",None)
                m.pop("strike",None)
                m.update(_stack=m["y"], jump_start=0, leap=0)
            break

    assigned={}
    for pid,(ids,anchor,start) in active.items():
        x,y,z=anchor
        ready=True
        for layer,i in enumerate(ids):
            m=living[i]
            dx,dz=x-m["x"],z-m["z"]
            distance=math.hypot(dx,dz)
            if ready and layer and now-start > .65*layer and m.get("frozen",0) <= now:
                factor=min(1,dt*2.5/max(distance,.001))
                m["x"]+=dx*factor
                m["z"]+=dz*factor
                if distance < 1.1:
                    m["y"]=min(y+layer*LAYER,m["y"]+dt*1.85)
            ready=ready and distance < .22 and abs(m["y"]-y-layer*LAYER)<.08
            m["yaw"]=math.atan2(targets[pid][0]-m["x"], targets[pid][2]-m["z"])
            assigned[i]=pid if ready and layer==len(ids)-1 else None

    for i,m in living.items():
        if "_stack" in m and i not in assigned:
            m["y"]=max(m["_stack"],m["y"]-dt*6)
            m.pop("strike",None)
            if m["y"] <= m["_stack"]:
                del m["_stack"]
            assigned[i]=None
    return assigned
