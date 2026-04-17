static Object SpawnObject(string type, vector position, vector orientation, float scale = 1.0)
{
    Object obj;
    if (type.Contains(".p3d")) {
        obj = GetGame().CreateStaticObjectUsingP3D(type, position, orientation, scale, false);
    } else {        
        obj = GetGame().CreateObjectEx(type, position, ECE_SETUP | ECE_CREATEPHYSICS | ECE_NOLIFETIME | ECE_NOPERSISTENCY_WORLD | ECE_NOPERSISTENCY_CHAR);
    }

    if (!obj) {
        Error("Failed to create object " + type);
        return null;
    }

    obj.SetPosition(position);
    obj.SetOrientation(orientation);
    obj.SetOrientation(obj.GetOrientation());
    obj.SetScale(scale);
    obj.Update();
	obj.SetAffectPathgraph(true, false);
	if (obj.CanAffectPathgraph()) {
        GetGame().GetCallQueue(CALL_CATEGORY_SYSTEM).CallLater(GetGame().UpdatePathgraphRegionByObject, 100, false, obj);
    } 

    return obj;
}

// Paste anything below this line into the bottom of your 'void main()' function


// Created Objects
SpawnObject("StaticObj_Boathouse_PierT", "1092.032104 -3.596747 786.612122", "-53.999996 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "1905.103638 -2.908355 1270.114624", "4.999961 0.000000 -0.000000", 0.999999);
SpawnObject("bldr_boat_small9", "1103.483643 0.288710 781.799011", "-48.999996 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "3052.467285 -3.612672 3794.977539", "56.999981 0.000000 -0.000000", 1);
SpawnObject("bldr_boat_small9", "3043.866211 0.272784 3786.011230", "61.999989 0.000000 -0.000000", 0.999999);
SpawnObject("bldr_boat_small9", "1906.873413 0.977100 1257.818481", "9.999947 0.000000 -0.000000", 0.999998);
SpawnObject("StaticObj_Boathouse_PierT", "556.630737 -2.891646 1159.638550", "116.999969 0.000000 -0.000000", 0.999999);
SpawnObject("bldr_boat_small9", "544.567017 0.993809 1162.603638", "121.999954 0.000000 -0.000000", 0.999999);
SpawnObject("StaticObj_Boathouse_PierT", "3530.280518 -3.238726 4482.409180", "144.999985 0.000000 -0.000000", 1);
SpawnObject("bldr_boat_small9", "3521.021240 0.646730 4490.692871", "149.999985 0.000000 -0.000000", 0.999999);
SpawnObject("StaticObj_Boathouse_PierT", "4094.455566 -3.290943 3671.606689", "-94.000015 0.000000 -0.000000", 0.999999);
SpawnObject("bldr_boat_small9", "4106.324219 0.594513 3675.279541", "-89.000023 0.000000 0.000000", 0.999999);


// Uncomment if you want to export loot from newly added buildings
// Position, Radius (increase if you have a larger map than Chernarus)
// GetCEApi().ExportProxyData(Vector(7500, GetGame().SurfaceY(7500, 7500), 7500), 20000);
