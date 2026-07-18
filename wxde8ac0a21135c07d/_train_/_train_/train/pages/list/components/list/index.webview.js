$gwx97_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_68 || [];
function gz$gwx97_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'list '],[[2,'?:'],[[6],[[7],[3,'tipsInfo']],[3,'desc']],[1,'list-mt'],[1,'']]])
Z([[7],[3,'isLoaded']])
Z([3,'#FFF0F0'])
Z([3,'#B8605F'])
Z([[6],[[7],[3,'tipsInfo']],[3,'desc']])
Z([3,'idx'])
Z([3,'traincode'])
Z([[7],[3,'traincodes']])
Z([3,'unique'])
Z([3,'clickTrainCodeHandler'])
Z([3,'list-item'])
Z([[7],[3,'idx']])
Z([3,'ticket-station'])
Z([3,'from-station'])
Z([3,'station-name'])
Z([a,[[6],[[7],[3,'traincode']],[3,'from_station_name']]])
Z([a,[3,'station-time '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,0]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,1]]],[1,'strong-font'],[1,'']]])
Z([a,[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'traincode']],[3,'start_time']],[[2,'!=='],[[6],[[7],[3,'traincode']],[3,'start_time']],[[6],[[7],[3,'traincode']],[3,'arrive_time']]]],[[6],[[7],[3,'traincode']],[3,'start_time']],[1,'--:--']],[3,' ']])
Z([3,'station-traincode'])
Z([a,[[6],[[7],[3,'traincode']],[3,'train_code']]])
Z([3,'list-arrow-image'])
Z([3,'https://p0.meituan.net/travelcube/4e165dcb95b639a2d983313d1cdb56c6156.png@108w_6h_80q'])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,2]],[[2,'==='],[[6],[[7],[3,'screen']],[3,'sortType']],[1,3]]],[1,'strong-font'],[1,'']])
Z([a,z[17][1],[[6],[[7],[3,'traincode']],[3,'runTime']],z[17][1]])
Z([3,'to-station'])
Z(z[14])
Z([a,[[6],[[7],[3,'traincode']],[3,'to_station_name']]])
Z([3,'station-time'])
Z([a,z[17][1],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'traincode']],[3,'arrive_time']],[[6],[[7],[3,'traincode']],[3,'start_time']]],[[2,'!=='],[[6],[[7],[3,'traincode']],[3,'start_time']],[[6],[[7],[3,'traincode']],[3,'arrive_time']]]],[[6],[[7],[3,'traincode']],[3,'arrive_time']],[1,'--:--']],z[17][1]])
Z([3,'ticket-right'])
Z([3,'ticket-price'])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isMoney']])
Z([3,'¥'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isMoney']],[1,'ticket-price-num'],[1,'warning-font']])
Z([a,z[17][1],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'showPriceText']],z[17][1]])
Z([[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'discountText']])
Z([3,'train-tag ticket-tag'])
Z([a,z[17][1],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'discountText']],z[17][1]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'isShowSeat']],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([3,'ticket-num'])
Z([3,'sidx'])
Z([3,'seat'])
Z([[6],[[7],[3,'traincode']],[3,'seats']])
Z(z[8])
Z([[2,'&&'],[[2,'<'],[[7],[3,'sidx']],[1,4]],[[2,'!=='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]])
Z([a,z[17][1],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[3,' 有 ']])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[17][1],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],z[17][1]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'<'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[[7],[3,'yupiaoThreshold']]]],[[2,'<='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[17][1]])
Z([3,'ticket-num-item-no-data'])
Z([3,' 抢'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[17][1]])
Z(z[51])
Z(z[52])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'seat']],[3,'seat_type_name_show']],[1,'无座']],[[2,'>'],[[6],[[7],[3,'seat']],[3,'seat_yupiao']],[1,0]]])
Z([a,z[17][1],z[46][2],z[46][3]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'code']],[1,2]]])
Z([3,'ticket-num warning-font no-ticket'])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'traincode']],[3,'show']],[3,'bottomText']],[[6],[[6],[[7],[3,'traincode']],[3,'status']],[3,'text']]]])
Z([[2,'==='],[[7],[3,'qiangpiaoStatus']],[1,true]])
Z([3,'go-qiangpiao'])
Z([3,'去抢票'])
Z([3,'safe-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_68=true;
var x=['./train/pages/list/components/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_68_1()
var eJRB=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var bKRB=_mz(z,'t-tips',['backgroundColor',2,'color',1,'content',2],[],e,s,gg)
_(eJRB,bKRB)
var oLRB=_v()
_(eJRB,oLRB)
var xMRB=function(fORB,oNRB,cPRB,gg){
var oRRB=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],fORB,oNRB,gg)
var oTRB=_n('view')
_rz(z,oTRB,'class',12,fORB,oNRB,gg)
var lURB=_n('view')
_rz(z,lURB,'class',13,fORB,oNRB,gg)
var aVRB=_n('view')
_rz(z,aVRB,'class',14,fORB,oNRB,gg)
var tWRB=_oz(z,15,fORB,oNRB,gg)
_(aVRB,tWRB)
_(lURB,aVRB)
var eXRB=_n('view')
_rz(z,eXRB,'class',16,fORB,oNRB,gg)
var bYRB=_oz(z,17,fORB,oNRB,gg)
_(eXRB,bYRB)
_(lURB,eXRB)
_(oTRB,lURB)
var oZRB=_n('view')
_rz(z,oZRB,'class',18,fORB,oNRB,gg)
var x1RB=_n('view')
var o2RB=_oz(z,19,fORB,oNRB,gg)
_(x1RB,o2RB)
_(oZRB,x1RB)
var f3RB=_mz(z,'image',['class',20,'src',1],[],fORB,oNRB,gg)
_(oZRB,f3RB)
var c4RB=_n('view')
_rz(z,c4RB,'class',22,fORB,oNRB,gg)
var h5RB=_oz(z,23,fORB,oNRB,gg)
_(c4RB,h5RB)
_(oZRB,c4RB)
_(oTRB,oZRB)
var o6RB=_n('view')
_rz(z,o6RB,'class',24,fORB,oNRB,gg)
var c7RB=_n('view')
_rz(z,c7RB,'class',25,fORB,oNRB,gg)
var o8RB=_oz(z,26,fORB,oNRB,gg)
_(c7RB,o8RB)
_(o6RB,c7RB)
var l9RB=_n('view')
_rz(z,l9RB,'class',27,fORB,oNRB,gg)
var a0RB=_oz(z,28,fORB,oNRB,gg)
_(l9RB,a0RB)
_(o6RB,l9RB)
_(oTRB,o6RB)
var tASB=_n('view')
_rz(z,tASB,'class',29,fORB,oNRB,gg)
var bCSB=_n('view')
_rz(z,bCSB,'class',30,fORB,oNRB,gg)
var oDSB=_v()
_(bCSB,oDSB)
if(_oz(z,31,fORB,oNRB,gg)){oDSB.wxVkey=1
var xESB=_n('text')
var oFSB=_oz(z,32,fORB,oNRB,gg)
_(xESB,oFSB)
_(oDSB,xESB)
}
var fGSB=_n('text')
_rz(z,fGSB,'class',33,fORB,oNRB,gg)
var cHSB=_oz(z,34,fORB,oNRB,gg)
_(fGSB,cHSB)
_(bCSB,fGSB)
oDSB.wxXCkey=1
_(tASB,bCSB)
var eBSB=_v()
_(tASB,eBSB)
if(_oz(z,35,fORB,oNRB,gg)){eBSB.wxVkey=1
var hISB=_n('view')
_rz(z,hISB,'class',36,fORB,oNRB,gg)
var oJSB=_oz(z,37,fORB,oNRB,gg)
_(hISB,oJSB)
_(eBSB,hISB)
}
eBSB.wxXCkey=1
_(oTRB,tASB)
_(oRRB,oTRB)
var cSRB=_v()
_(oRRB,cSRB)
if(_oz(z,38,fORB,oNRB,gg)){cSRB.wxVkey=1
var cKSB=_n('view')
_rz(z,cKSB,'class',39,fORB,oNRB,gg)
var oLSB=_v()
_(cKSB,oLSB)
var lMSB=function(tOSB,aNSB,ePSB,gg){
var oRSB=_v()
_(ePSB,oRSB)
if(_oz(z,44,tOSB,aNSB,gg)){oRSB.wxVkey=1
var xSSB=_n('text')
var oTSB=_v()
_(xSSB,oTSB)
if(_oz(z,45,tOSB,aNSB,gg)){oTSB.wxVkey=1
var cYSB=_n('text')
var oZSB=_oz(z,46,tOSB,aNSB,gg)
_(cYSB,oZSB)
_(oTSB,cYSB)
}
var fUSB=_v()
_(xSSB,fUSB)
if(_oz(z,47,tOSB,aNSB,gg)){fUSB.wxVkey=1
var l1SB=_n('text')
var a2SB=_oz(z,48,tOSB,aNSB,gg)
_(l1SB,a2SB)
_(fUSB,l1SB)
}
var cVSB=_v()
_(xSSB,cVSB)
if(_oz(z,49,tOSB,aNSB,gg)){cVSB.wxVkey=1
var t3SB=_n('text')
var e4SB=_oz(z,50,tOSB,aNSB,gg)
_(t3SB,e4SB)
var b5SB=_n('text')
_rz(z,b5SB,'class',51,tOSB,aNSB,gg)
var o6SB=_oz(z,52,tOSB,aNSB,gg)
_(b5SB,o6SB)
_(t3SB,b5SB)
_(cVSB,t3SB)
}
var hWSB=_v()
_(xSSB,hWSB)
if(_oz(z,53,tOSB,aNSB,gg)){hWSB.wxVkey=1
var x7SB=_n('text')
var o8SB=_oz(z,54,tOSB,aNSB,gg)
_(x7SB,o8SB)
var f9SB=_n('text')
_rz(z,f9SB,'class',55,tOSB,aNSB,gg)
var c0SB=_oz(z,56,tOSB,aNSB,gg)
_(f9SB,c0SB)
_(x7SB,f9SB)
_(hWSB,x7SB)
}
var oXSB=_v()
_(xSSB,oXSB)
if(_oz(z,57,tOSB,aNSB,gg)){oXSB.wxVkey=1
var hATB=_n('text')
var oBTB=_oz(z,58,tOSB,aNSB,gg)
_(hATB,oBTB)
_(oXSB,hATB)
}
oTSB.wxXCkey=1
fUSB.wxXCkey=1
cVSB.wxXCkey=1
hWSB.wxXCkey=1
oXSB.wxXCkey=1
_(oRSB,xSSB)
}
oRSB.wxXCkey=1
return ePSB
}
oLSB.wxXCkey=2
_2z(z,42,lMSB,fORB,oNRB,gg,oLSB,'seat','sidx','unique')
_(cSRB,cKSB)
}
else if(_oz(z,59,fORB,oNRB,gg)){cSRB.wxVkey=2
var cCTB=_n('view')
_rz(z,cCTB,'class',60,fORB,oNRB,gg)
var lETB=_n('text')
var aFTB=_oz(z,61,fORB,oNRB,gg)
_(lETB,aFTB)
_(cCTB,lETB)
var oDTB=_v()
_(cCTB,oDTB)
if(_oz(z,62,fORB,oNRB,gg)){oDTB.wxVkey=1
var tGTB=_n('view')
_rz(z,tGTB,'class',63,fORB,oNRB,gg)
var eHTB=_oz(z,64,fORB,oNRB,gg)
_(tGTB,eHTB)
_(oDTB,tGTB)
}
oDTB.wxXCkey=1
_(cSRB,cCTB)
}
cSRB.wxXCkey=1
_(cPRB,oRRB)
return cPRB
}
oLRB.wxXCkey=4
_2z(z,7,xMRB,e,s,gg,oLRB,'traincode','idx','unique')
var bITB=_n('view')
_rz(z,bITB,'class',65,e,s,gg)
_(eJRB,bITB)
_(r,eJRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/components/list/index.wxml'] = [$gwx97_XC_68, './train/pages/list/components/list/index.wxml'];else __wxAppCode__['train/pages/list/components/list/index.wxml'] = $gwx97_XC_68( './train/pages/list/components/list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/components/list/index.wxss'] = setCssToHead(["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button:after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\n.",[1],"tc{text-align:center}\n.",[1],"train-tag{box-sizing:border-box;color:#ff7710;display:inline-block;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,10],";position:relative}\n.",[1],"train-tag::after{border:",[0,2]," solid rgba(255,119,16,.6);border-radius:",[0,8],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n@media (-webkit-min-device-pixel-ratio:1){.",[1],"train-tag::after{border-width:",[0,4],"}\n}@media (-webkit-min-device-pixel-ratio:2){.",[1],"train-tag::after{border-width:",[0,3],"}\n}@media (-webkit-min-device-pixel-ratio:3){.",[1],"train-tag::after{border-width:",[0,1],"}\n}.",[1],"list{margin-top:",[0,98],";padding-bottom:",[0,98],"}\n.",[1],"safe-area{height:calc(env(safe-area-inset-bottom) / 2);height:calc(constant(safe-area-inset-bottom) / 2)}\n.",[1],"list.",[1],"list-mt{margin-top:",[0,88],"}\n.",[1],"list .",[1],"list-item{background:#fff;border-radius:4px;margin:",[0,12],";padding:",[0,24]," ",[0,24]," 0}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station{display:flex;line-height:1;padding-bottom:",[0,24],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"from-station,.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"to-station{flex:1}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-traincode,.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-price{flex:1.34}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-traincode{color:#888;font-size:",[0,24],";text-align:center}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-traincode .",[1],"list-arrow-image{height:",[0,6],";margin:",[0,8]," 0 ",[0,12],";width:",[0,106],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-right,.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"to-station{text-align:right}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-right{width:",[0,192],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-name{color:#353535;font-size:",[0,30],";padding-bottom:",[0,16],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"station-time{color:#000;font-size:",[0,40],";font-weight:700}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-price{color:#ff7710;font-size:",[0,26],";font-weight:700}\n.",[1],"list .",[1],"list-item .",[1],"ticket-station .",[1],"ticket-price .",[1],"ticket-price-num{font-size:",[0,40],";font-weight:700}\n.",[1],"list .",[1],"list-item .",[1],"ticket-num{border-top:1px dashed #cfcfcf;color:#353535;font-size:",[0,22],";padding:",[0,24]," 0}\n.",[1],"list .",[1],"list-item .",[1],"ticket-num \x3e wx-text:not(:first-child){margin-left:",[0,32],"}\n.",[1],"list .",[1],"list-item .",[1],"ticket-num .",[1],"ticket-num-item-no-data{color:#ff2727}\n.",[1],"list .",[1],"list-item .",[1],"no-ticket{align-items:center;display:flex;justify-content:space-between;padding:",[0,12]," 0;text-align:left}\n.",[1],"list .",[1],"list-item .",[1],"go-qiangpiao{background:#ff7710;border-radius:",[0,4],";color:#fff;font-size:",[0,24],";height:",[0,46],";letter-spacing:0;line-height:",[0,46],";text-align:center;width:",[0,96],"}\n.",[1],"list .",[1],"list-item .",[1],"warning-font{color:#888;font-size:",[0,26],";font-weight:400}\n.",[1],"list .",[1],"list-item .",[1],"warning-top{margin-top:",[0,26],"}\n.",[1],"list .",[1],"list-item .",[1],"strong-font{color:#f24e4c!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/list/components/list/index.wxss:1:2218)",{path:"./train/pages/list/components/list/index.wxss"});
}