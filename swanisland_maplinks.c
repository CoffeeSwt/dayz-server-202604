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
SpawnObject("StaticObj_Boathouse_PierT", "1754.488037 -3.546097 1125.598145", "-70.999992 0.000000 0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "1726.732178 -3.371447 1139.108032", "-70.999992 0.000000 0.000000", 1);
SpawnObject("Land_Boat_Small9_DE", "1763.629272 -0.020312 1117.039795", "-61.999989 0.000000 0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierR", "1622.592041 -3.183870 457.803253", "-72.000008 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "1622.105225 -3.244861 435.439117", "0.000000 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "1618.367188 -3.419511 404.797607", "0.000000 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierR", "1705.744873 -3.310456 1146.849609", "-143.000000 0.000000 -0.000000", 1);
SpawnObject("Land_Boat_Small9_DE", "1613.251343 0.106274 393.367371", "9.000000 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "555.381348 -3.525896 596.781860", "112.999985 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "582.126160 -3.351246 581.368530", "112.999985 0.000000 -0.000000", 1);
SpawnObject("Land_Boat_Small9_DE", "546.858765 -0.000111 605.957336", "121.999985 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierR", "602.522156 -3.290255 572.181946", "40.999992 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "339.198639 -3.352855 1291.360596", "167.000000 0.000000 -0.000000", 0.999999);
SpawnObject("StaticObj_Boathouse_PierT", "342.449432 -3.178205 1260.663574", "167.000000 0.000000 -0.000000", 0.999999);
SpawnObject("Land_Boat_Small9_DE", "341.613098 0.172930 1303.648438", "175.999969 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierR", "347.006042 -3.117215 1238.762817", "94.999985 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "1174.354980 -3.412660 1655.222778", "156.999969 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierT", "1182.885742 -3.238010 1625.556396", "156.999969 0.000000 -0.000000", 1);
SpawnObject("Land_Boat_Small9_DE", "1174.596436 0.113125 1667.743408", "165.999985 0.000000 -0.000000", 1);
SpawnObject("StaticObj_Boathouse_PierR", "1191.175903 -3.177020 1604.779785", "84.999969 0.000000 -0.000000", 1);


// Uncomment if you want to export loot from newly added buildings
// Position, Radius (increase if you have a larger map than Chernarus)
// GetCEApi().ExportProxyData(Vector(7500, GetGame().SurfaceY(7500, 7500), 7500), 20000);
