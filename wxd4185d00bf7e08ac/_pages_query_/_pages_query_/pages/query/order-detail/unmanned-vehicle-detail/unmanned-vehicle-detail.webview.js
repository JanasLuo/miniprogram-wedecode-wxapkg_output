$gwx27_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_32 || [];
function gz$gwx27_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unmanned-vehicle'])
Z([[7],[3,'showError']])
Z([3,'error'])
Z([3,'img-car'])
Z([3,'widthFix'])
Z([a,[[7],[3,'imageCDNPath']],[3,'driverless-cars.png']])
Z([3,'暂无该班次'])
Z([3,'无人车位置信息'])
Z([[2,'!'],[[7],[3,'showLoading']]])
Z([[2,'!'],[[7],[3,'isSend']]])
Z([3,'flex upper-tip'])
Z([3,'content'])
Z([3,'无人车到您预约的站点前将通过电话/微信等方式通知您，途经点也可取件，如有疑问可联系快递员'])
Z([3,'station-msg'])
Z([3,'label'])
Z([3,'站点信息'])
Z([3,'msg'])
Z([3,'各站点预计停留10分钟'])
Z([3,'card'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'isSend']]],[[2,'&&'],[[7],[3,'isSend']],[[2,'>'],[[7],[3,'currentIndex']],[1,0]]]],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']]])
Z([3,'location'])
Z([3,'distance'])
Z([3,' 距 '])
Z([3,'site'])
Z([a,[[2,'||'],[[6],[[7],[3,'unmannedVehicleObj']],[3,'linkStationName']],[1,'--']]])
Z([[2,'&&'],[[7],[3,'isSend']],[[2,'==='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'reserveStatus']],[[6],[[7],[3,'RESERVE_STATUS']],[3,'ALREADY_INTO_ARK']]]])
Z([3,'status'])
Z([3,' 快件已入柜 '])
Z([[2,'==='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']],[[6],[[7],[3,'TRANSPORT_STATUS']],[3,'FINISHED']]])
Z(z[26])
Z([a,[3,' '],[[2,'?:'],[[7],[3,'isSend']],[1,'已完结'],[1,'快件已取出']],[3,' ']])
Z([[2,'>'],[[6],[[7],[3,'unmannedVehicleObj']],[3,'toLinkStationNumber']],[[6],[[7],[3,'LINK_STAATION_NUMBER']],[3,'ARRIVED']]])
Z(z[26])
Z([a,[3,' 还有'],[[2,'||'],[[6],[[7],[3,'unmannedVehicleObj']],[3,'toLinkStationNumber']],[1,'--']],[3,'站 ']])
Z([[2,'==='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'toLinkStationNumber']],[[6],[[7],[3,'LINK_STAATION_NUMBER']],[3,'ARRIVED']]])
Z(z[26])
Z([3,' 已到站 '])
Z([[2,'==='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'toLinkStationNumber']],[[6],[[7],[3,'LINK_STAATION_NUMBER']],[3,'STATIONED']]])
Z(z[26])
Z([3,' 已过站 '])
Z(z[26])
Z([3,' 待发车 '])
Z([3,'location no-setoff'])
Z(z[26])
Z([3,' 暂未出发 '])
Z(z[16])
Z([a,[[2,'||'],[[6],[[7],[3,'unmannedVehicleObj']],[3,'appointmentTime']],[1,'']]])
Z([3,'code'])
Z(z[14])
Z([a,[[2,'?:'],[[7],[3,'isSend']],[1,'寄件码：'],[1,'取件码：']]])
Z([3,'number'])
Z([a,[[2,'||'],[[6],[[7],[3,'unmannedVehicleObj']],[3,'text']],[1,'--']]])
Z([3,'route'])
Z([[6],[[6],[[7],[3,'unmannedVehicleObj']],[3,'stationList']],[3,'length']])
Z([3,'map'])
Z([[6],[[7],[3,'unmannedVehicleObj']],[3,'stationList']])
Z([3,'index'])
Z([a,[3,'flex platform '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'stationId']],[[6],[[7],[3,'unmannedVehicleObj']],[3,'linkStationId']]],[[6],[[7],[3,'item']],[3,'reserveStation']]],[1,'pickup-point'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']],[[6],[[7],[3,'TRANSPORT_STATUS']],[3,'PASS']]],[1,'finished'],[1,'']]])
Z([a,[3,'car '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]],[1,'active'],[1,'']],z[57][3],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']],[[6],[[7],[3,'TRANSPORT_STATUS']],[3,'IN_TRANSIT']]],[1,'half'],[1,'']]])
Z([a,z[5][1],[3,'unmanned-vehicle-card.png']])
Z([a,[3,'trajectory '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]],[[2,'!=='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']],[[6],[[7],[3,'TRANSPORT_STATUS']],[3,'IN_TRANSIT']]]],[1,'active'],[1,'']]])
Z([3,'line'])
Z([a,[[2,'?:'],[[2,'<'],[[7],[3,'index']],[[7],[3,'currentIndex']]],[1,'active'],[1,'']],z[57][3],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]],[[2,'==='],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']],[[6],[[7],[3,'TRANSPORT_STATUS']],[3,'IN_TRANSIT']]]],[1,'half'],[1,'']]])
Z([3,'station-name'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'item']],[3,'stationName']]])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]])
Z(z[16])
Z([a,z[30][1],[[2,'||'],[[6],[[7],[3,'transportStatusMsgMap']],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']]],[1,'']],z[30][1]])
Z([3,'point'])
Z([3,'bg'])
Z([a,z[5][1],[3,'unmanned-vehicle-bubble.png']])
Z([3,'text'])
Z([a,[[2,'?:'],[[7],[3,'isSend']],[1,'预约寄件点'],[1,'取件点']]])
Z([[2,'!'],[[6],[[7],[3,'unmannedVehicleObj']],[3,'expressTransportStatus']]])
Z([3,'no-map'])
Z([3,'car'])
Z(z[3])
Z(z[4])
Z([a,z[5][1],z[5][2]])
Z([[6],[[7],[3,'unmannedVehicleObj']],[3,'linkStationName']])
Z([3,'title'])
Z([a,z[30][1],[[6],[[7],[3,'unmannedVehicleObj']],[3,'linkStationName']],z[30][1]])
Z(z[69])
Z(z[70])
Z([a,z[5][1],z[71][2]])
Z(z[72])
Z([a,z[73][1]])
Z(z[16])
Z([3,'不要着急，还没到出发的时间噢~'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_32=true;
var x=['./pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_32_1()
var e0MB=_n('view')
_rz(z,e0MB,'class',0,e,s,gg)
var bANB=_v()
_(e0MB,bANB)
if(_oz(z,1,e,s,gg)){bANB.wxVkey=1
var oBNB=_n('view')
_rz(z,oBNB,'class',2,e,s,gg)
var xCNB=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(oBNB,xCNB)
var oDNB=_n('view')
var fENB=_oz(z,6,e,s,gg)
_(oDNB,fENB)
_(oBNB,oDNB)
var cFNB=_n('view')
var hGNB=_oz(z,7,e,s,gg)
_(cFNB,hGNB)
_(oBNB,cFNB)
_(bANB,oBNB)
}
else if(_oz(z,8,e,s,gg)){bANB.wxVkey=2
var oHNB=_n('view')
var cINB=_v()
_(oHNB,cINB)
if(_oz(z,9,e,s,gg)){cINB.wxVkey=1
var oJNB=_n('view')
_rz(z,oJNB,'class',10,e,s,gg)
var lKNB=_n('text')
_rz(z,lKNB,'class',11,e,s,gg)
var aLNB=_oz(z,12,e,s,gg)
_(lKNB,aLNB)
_(oJNB,lKNB)
_(cINB,oJNB)
}
var tMNB=_n('view')
_rz(z,tMNB,'class',13,e,s,gg)
var eNNB=_n('text')
_rz(z,eNNB,'class',14,e,s,gg)
var bONB=_oz(z,15,e,s,gg)
_(eNNB,bONB)
_(tMNB,eNNB)
var oPNB=_n('text')
_rz(z,oPNB,'class',16,e,s,gg)
var xQNB=_oz(z,17,e,s,gg)
_(oPNB,xQNB)
_(tMNB,oPNB)
_(oHNB,tMNB)
var oRNB=_n('view')
_rz(z,oRNB,'class',18,e,s,gg)
var fSNB=_v()
_(oRNB,fSNB)
if(_oz(z,19,e,s,gg)){fSNB.wxVkey=1
var cTNB=_n('view')
_rz(z,cTNB,'class',20,e,s,gg)
var oVNB=_n('view')
_rz(z,oVNB,'class',21,e,s,gg)
var cWNB=_oz(z,22,e,s,gg)
_(oVNB,cWNB)
var oXNB=_n('text')
_rz(z,oXNB,'class',23,e,s,gg)
var lYNB=_oz(z,24,e,s,gg)
_(oXNB,lYNB)
_(oVNB,oXNB)
_(cTNB,oVNB)
var hUNB=_v()
_(cTNB,hUNB)
if(_oz(z,25,e,s,gg)){hUNB.wxVkey=1
var aZNB=_n('view')
_rz(z,aZNB,'class',26,e,s,gg)
var t1NB=_oz(z,27,e,s,gg)
_(aZNB,t1NB)
_(hUNB,aZNB)
}
else if(_oz(z,28,e,s,gg)){hUNB.wxVkey=2
var e2NB=_n('view')
_rz(z,e2NB,'class',29,e,s,gg)
var b3NB=_oz(z,30,e,s,gg)
_(e2NB,b3NB)
_(hUNB,e2NB)
}
else if(_oz(z,31,e,s,gg)){hUNB.wxVkey=3
var o4NB=_n('view')
_rz(z,o4NB,'class',32,e,s,gg)
var x5NB=_oz(z,33,e,s,gg)
_(o4NB,x5NB)
_(hUNB,o4NB)
}
else if(_oz(z,34,e,s,gg)){hUNB.wxVkey=4
var o6NB=_n('view')
_rz(z,o6NB,'class',35,e,s,gg)
var f7NB=_oz(z,36,e,s,gg)
_(o6NB,f7NB)
_(hUNB,o6NB)
}
else if(_oz(z,37,e,s,gg)){hUNB.wxVkey=5
var c8NB=_n('view')
_rz(z,c8NB,'class',38,e,s,gg)
var h9NB=_oz(z,39,e,s,gg)
_(c8NB,h9NB)
_(hUNB,c8NB)
}
else{hUNB.wxVkey=6
var o0NB=_n('view')
_rz(z,o0NB,'class',40,e,s,gg)
var cAOB=_oz(z,41,e,s,gg)
_(o0NB,cAOB)
_(hUNB,o0NB)
}
hUNB.wxXCkey=1
_(fSNB,cTNB)
}
else{fSNB.wxVkey=2
var oBOB=_n('view')
_rz(z,oBOB,'class',42,e,s,gg)
var lCOB=_n('view')
_rz(z,lCOB,'class',43,e,s,gg)
var aDOB=_oz(z,44,e,s,gg)
_(lCOB,aDOB)
_(oBOB,lCOB)
var tEOB=_n('view')
_rz(z,tEOB,'class',45,e,s,gg)
var eFOB=_oz(z,46,e,s,gg)
_(tEOB,eFOB)
_(oBOB,tEOB)
_(fSNB,oBOB)
}
var bGOB=_n('view')
_rz(z,bGOB,'class',47,e,s,gg)
var oHOB=_n('view')
_rz(z,oHOB,'class',48,e,s,gg)
var xIOB=_oz(z,49,e,s,gg)
_(oHOB,xIOB)
_(bGOB,oHOB)
var oJOB=_n('view')
_rz(z,oJOB,'class',50,e,s,gg)
var fKOB=_oz(z,51,e,s,gg)
_(oJOB,fKOB)
_(bGOB,oJOB)
_(oRNB,bGOB)
fSNB.wxXCkey=1
_(oHNB,oRNB)
var cLOB=_n('view')
_rz(z,cLOB,'class',52,e,s,gg)
var hMOB=_v()
_(cLOB,hMOB)
if(_oz(z,53,e,s,gg)){hMOB.wxVkey=1
var oNOB=_n('view')
_rz(z,oNOB,'class',54,e,s,gg)
var cOOB=_v()
_(oNOB,cOOB)
var oPOB=function(aROB,lQOB,tSOB,gg){
var bUOB=_n('view')
_rz(z,bUOB,'class',57,aROB,lQOB,gg)
var oVOB=_mz(z,'image',['class',58,'src',1],[],aROB,lQOB,gg)
_(bUOB,oVOB)
var xWOB=_n('view')
_rz(z,xWOB,'class',60,aROB,lQOB,gg)
var oXOB=_n('view')
_rz(z,oXOB,'class',61,aROB,lQOB,gg)
var fYOB=_n('view')
_rz(z,fYOB,'class',62,aROB,lQOB,gg)
_(oXOB,fYOB)
_(xWOB,oXOB)
_(bUOB,xWOB)
var cZOB=_n('view')
_rz(z,cZOB,'class',63,aROB,lQOB,gg)
var o2OB=_n('text')
_rz(z,o2OB,'class',64,aROB,lQOB,gg)
var c3OB=_oz(z,65,aROB,lQOB,gg)
_(o2OB,c3OB)
_(cZOB,o2OB)
var h1OB=_v()
_(cZOB,h1OB)
if(_oz(z,66,aROB,lQOB,gg)){h1OB.wxVkey=1
var o4OB=_n('view')
_rz(z,o4OB,'class',67,aROB,lQOB,gg)
var l5OB=_oz(z,68,aROB,lQOB,gg)
_(o4OB,l5OB)
_(h1OB,o4OB)
}
var a6OB=_n('view')
_rz(z,a6OB,'class',69,aROB,lQOB,gg)
var t7OB=_mz(z,'image',['class',70,'src',1],[],aROB,lQOB,gg)
_(a6OB,t7OB)
var e8OB=_n('view')
_rz(z,e8OB,'class',72,aROB,lQOB,gg)
var b9OB=_oz(z,73,aROB,lQOB,gg)
_(e8OB,b9OB)
_(a6OB,e8OB)
_(cZOB,a6OB)
h1OB.wxXCkey=1
_(bUOB,cZOB)
_(tSOB,bUOB)
return tSOB
}
cOOB.wxXCkey=2
_2z(z,55,oPOB,e,s,gg,cOOB,'item','index','index')
_(hMOB,oNOB)
}
else if(_oz(z,74,e,s,gg)){hMOB.wxVkey=2
var o0OB=_n('view')
_rz(z,o0OB,'class',75,e,s,gg)
var oBPB=_n('view')
_rz(z,oBPB,'class',76,e,s,gg)
var fCPB=_mz(z,'image',['class',77,'mode',1,'src',2],[],e,s,gg)
_(oBPB,fCPB)
_(o0OB,oBPB)
var xAPB=_v()
_(o0OB,xAPB)
if(_oz(z,80,e,s,gg)){xAPB.wxVkey=1
var cDPB=_n('view')
_rz(z,cDPB,'class',81,e,s,gg)
var hEPB=_oz(z,82,e,s,gg)
_(cDPB,hEPB)
var oFPB=_n('view')
_rz(z,oFPB,'class',83,e,s,gg)
var cGPB=_mz(z,'image',['class',84,'src',1],[],e,s,gg)
_(oFPB,cGPB)
var oHPB=_n('view')
_rz(z,oHPB,'class',86,e,s,gg)
var lIPB=_oz(z,87,e,s,gg)
_(oHPB,lIPB)
_(oFPB,oHPB)
_(cDPB,oFPB)
_(xAPB,cDPB)
}
var aJPB=_n('view')
_rz(z,aJPB,'class',88,e,s,gg)
var tKPB=_oz(z,89,e,s,gg)
_(aJPB,tKPB)
_(o0OB,aJPB)
xAPB.wxXCkey=1
_(hMOB,o0OB)
}
hMOB.wxXCkey=1
_(oHNB,cLOB)
cINB.wxXCkey=1
_(bANB,oHNB)
}
bANB.wxXCkey=1
_(r,e0MB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_32";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxml'] = [$gwx27_XC_32, './pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxml'];else __wxAppCode__['pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxml'] = $gwx27_XC_32( './pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxss'] = setCssToHead(["body{background:#fff;box-sizing:border-box;height:100%;padding:0;width:100%}\n.",[1],"flex{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex}\n.",[1],"msg{color:grey}\n.",[1],"unmanned-vehicle{color:#333;font-size:",[0,28],";height:100%;line-height:1.5;width:100%}\n.",[1],"unmanned-vehicle .",[1],"error{-webkit-align-items:center;align-items:center;color:#0f1214;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,32],";font-weight:600;height:100%;-webkit-justify-content:center;justify-content:center;line-height:",[0,45],";text-align:center}\n.",[1],"unmanned-vehicle .",[1],"error .",[1],"img-car{height:",[0,174],";margin-bottom:",[0,48],";margin-top:-24vh;width:",[0,232],"}\n.",[1],"unmanned-vehicle .",[1],"upper-tip{-webkit-align-items:start;align-items:start;background:#fcf4dd;color:#f48944;font-size:",[0,24],";line-height:",[0,32],";opacity:.98;padding:",[0,16]," ",[0,20]," ",[0,12],"}\n.",[1],"unmanned-vehicle .",[1],"upper-tip .",[1],"content{-webkit-flex:1;flex:1;padding-left:",[0,20],";position:relative}\n.",[1],"unmanned-vehicle .",[1],"upper-tip .",[1],"content::before{background:#f48944;border-radius:50%;content:\x22\x22;display:inline-block;height:",[0,8],";left:",[0,2],";position:absolute;top:",[0,12],";width:",[0,8],"}\n.",[1],"unmanned-vehicle .",[1],"station-msg{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;padding:",[0,44]," ",[0,44]," ",[0,35],"}\n.",[1],"unmanned-vehicle .",[1],"station-msg .",[1],"label{color:#0f1214;font-size:",[0,32],";font-weight:500;line-height:",[0,45],";margin-right:",[0,16],"}\n.",[1],"unmanned-vehicle .",[1],"station-msg .",[1],"msg{font-size:",[0,26],"}\n.",[1],"unmanned-vehicle .",[1],"card{-webkit-align-items:center;align-items:center;border-radius:",[0,8],";box-shadow:",[0,0]," ",[0,4]," ",[0,18]," rgba(0,0,0,.06);box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,204],";margin:0 ",[0,26],";padding:",[0,28]," ",[0,32]," ",[0,28]," ",[0,40],";width:",[0,698],"}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"row{padding:",[0,6]," 0}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"location{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;line-height:",[0,42],";position:relative}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"location .",[1],"distance{font-size:",[0,28],";margin-bottom:",[0,6],"}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"location .",[1],"distance .",[1],"site{color:#0f1214;font-weight:500;padding:0 ",[0,10],"}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"location .",[1],"status{color:#0f1214;font-size:",[0,34],";font-weight:600}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"location.",[1],"no-setoff .",[1],"status{margin-bottom:",[0,14],"}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"code{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;line-height:",[0,42],";padding-left:",[0,28],";position:relative}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"code::before{background:#f0f0f0;content:\x22\x22;height:100%;left:0;position:absolute;top:0;width:",[0,1],"}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"code .",[1],"label{color:#0f1214;font-size:",[0,28],";font-weight:500;margin-bottom:",[0,12],"}\n.",[1],"unmanned-vehicle .",[1],"card .",[1],"code .",[1],"number{color:#ff3a3a;font-size:",[0,42],";font-weight:600;letter-spacing:",[0,2],";line-height:1.5}\n.",[1],"unmanned-vehicle .",[1],"route{padding:",[0,60]," 0 ",[0,120],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform{font-size:",[0,32],";font-weight:400;height:",[0,140],";line-height:",[0,42],";padding-left:",[0,210],";position:relative}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"trajectory{height:",[0,140],";position:relative;top:",[0,12],";width:",[0,24],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"trajectory::after{background:#fff;border:",[0,8]," solid #000;border-radius:50%;box-sizing:border-box;content:\x22\x22;height:",[0,24],";left:0;position:absolute;top:",[0,-2],";width:",[0,24],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"trajectory.",[1],"active::after{border:",[0,8]," solid #ff3a3a}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"line{background:rgba(255,58,58,.26);height:",[0,124],";left:",[0,6],";position:absolute;top:",[0,18],";width:",[0,14],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"line .",[1],"active{background:#ff3a3a;height:",[0,124],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"line .",[1],"half{background:#ff3a3a;border-radius:0 0 ",[0,6]," ",[0,6],";height:",[0,80],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"line::after{border-bottom:",[0,4]," solid #fff;border-right:",[0,4]," solid #fff;content:\x22\x22;display:inline-block;height:",[0,6],";left:0;margin-left:",[0,3],";margin-top:",[0,-8],";position:absolute;top:50%;-webkit-transform:rotate(45deg);transform:rotate(45deg);width:",[0,6],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform:last-child .",[1],"trajectory .",[1],"line{display:none}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"station-name{display:inline-block;padding-left:",[0,56],";position:relative}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"station-name .",[1],"name{color:#0f1214;font-size:",[0,32],";line-height:1.3}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"station-name .",[1],"msg{font-size:",[0,24],";margin-top:",[0,5],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform.",[1],"pickup-point .",[1],"station-name{color:#dc1e32}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform.",[1],"pickup-point .",[1],"station-name .",[1],"point{display:inline-block}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"car{display:none;height:",[0,56],";left:",[0,108],";position:absolute;top:0;width:",[0,78],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"car.",[1],"active{display:inline-block}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"platform .",[1],"car.",[1],"half{top:",[0,80],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"finished:last-child .",[1],"car,.",[1],"unmanned-vehicle .",[1],"route .",[1],"map .",[1],"to-depart:first-child .",[1],"car{display:inline-block}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"no-map{text-align:center}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"no-map .",[1],"car{-webkit-align-items:center;align-items:center;background-color:#f5f5f5;border-radius:",[0,26],";display:-webkit-flex;display:flex;height:",[0,246],";-webkit-justify-content:center;justify-content:center;margin:",[0,88]," auto ",[0,104],";width:",[0,356],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"no-map .",[1],"car .",[1],"img-car{height:",[0,132],";width:",[0,176],"}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"no-map .",[1],"title{color:#ff3a3a;font-size:",[0,32],";font-weight:500;line-height:",[0,42],";margin-bottom:",[0,32],";position:relative}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"no-map .",[1],"title .",[1],"point{display:inline-block;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"unmanned-vehicle .",[1],"route .",[1],"no-map .",[1],"msg{font-size:",[0,26],";line-height:",[0,32],"}\n.",[1],"point{background:#fff;display:none;height:",[0,60],";left:",[0,10],";min-width:",[0,129],";padding:0 ",[0,19],";position:absolute;top:",[0,-62],"}\n.",[1],"point .",[1],"bg{z-index:1}\n.",[1],"point .",[1],"bg,.",[1],"point .",[1],"text{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"point .",[1],"text{color:#333334;display:inline-block;font-size:",[0,24],";font-weight:500;line-height:",[0,52],";text-align:center;z-index:2}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxss:1:1)",{path:"./pages/query/order-detail/unmanned-vehicle-detail/unmanned-vehicle-detail.wxss"});
}