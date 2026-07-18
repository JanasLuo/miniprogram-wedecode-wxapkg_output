$gwx27_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_3 || [];
function gz$gwx27_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'appointment-card'])
Z([3,'header'])
Z([3,'waybill-number-block'])
Z([3,'upmark-bg-black'])
Z([3,'scaleToFill'])
Z([a,[[7],[3,'imageCDNPath']],[3,'card-upmarket-bg-black.png']])
Z([3,'copyWaybillNo'])
Z([3,'waybill-number-no'])
Z([a,[[2,'?:'],[[7],[3,'waybillNo']],[[2,'+'],[1,'运单号：'],[[7],[3,'waybillNo']]],[[2,'+'],[1,'订单号：'],[[7],[3,'appointmentNo']]]]])
Z(z[6])
Z([3,'icon-copy'])
Z([[2,'?:'],[[7],[3,'isHighEndProduct']],[1,'#FFFF00'],[1,'#FFFFFF']])
Z([3,'copy'])
Z([3,'24'])
Z([[7],[3,'showElectronicStubEntry']])
Z([3,'onTapElectronicStubEntry'])
Z([3,'electronic-hot-zone'])
Z([3,'电子存根'])
Z([3,'electronic-stub'])
Z([3,'电子存根'])
Z([3,'#0A0F16'])
Z([3,'chevron-right'])
Z([3,'30'])
Z([3,'body'])
Z([3,'left'])
Z([3,'status'])
Z([a,[[7],[3,'statusText']]])
Z([[7],[3,'statusBubbleText']])
Z([3,'status-bubble'])
Z([3,'status-bubble-txt'])
Z([a,[[7],[3,'statusBubbleText']]])
Z([3,'status-bubble-triangle'])
Z([a,z[5][1],[3,'status-bubble-triangle.png']])
Z([[2,'&&'],[[7],[3,'statusText']],[[7],[3,'isShowStatusDetail']]])
Z([3,'onTapStatusDetail'])
Z([3,'status-detail'])
Z([3,'status-detail-txt'])
Z([a,[[7],[3,'statusDetail']]])
Z([[7],[3,'statusDetailClickable']])
Z([3,'status-detail-icon'])
Z([3,'#808080'])
Z([3,'info-circle'])
Z(z[22])
Z([a,[3,'right '],[[2,'?:'],[[7],[3,'isPostalAddr']],[1,'postal-addr'],[1,'']]])
Z([a,[3,'from-city '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'fromCityNameTextList']],[3,'length']],[1,1]],[1,'two-rows'],[1,'']],[3,' num-'],[[7],[3,'maxFromCityNameNum']]])
Z([[7],[3,'fromCityNameTextList']])
Z([3,'index'])
Z([3,'city text'])
Z([a,[[7],[3,'item']]])
Z(z[25])
Z([3,'#000000'])
Z([3,'route'])
Z([3,'72'])
Z([a,[3,'to-city '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'toCityNameTextList']],[3,'length']],[1,1]],[1,'two-rows'],[1,'']]])
Z([[7],[3,'toCityNameTextList']])
Z(z[46])
Z(z[47])
Z([a,z[48][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_3=true;
var x=['./pages/query/order-detail/booking-detail/components/appointment-card/appointment-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_3_1()
var oRG=_n('view')
_rz(z,oRG,'class',0,e,s,gg)
var lSG=_n('view')
_rz(z,lSG,'class',1,e,s,gg)
var tUG=_n('view')
_rz(z,tUG,'class',2,e,s,gg)
var eVG=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(tUG,eVG)
var bWG=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oXG=_oz(z,8,e,s,gg)
_(bWG,oXG)
_(tUG,bWG)
var xYG=_mz(z,'svg',['bindtap',9,'class',1,'color',2,'icon',3,'size',4],[],e,s,gg)
_(tUG,xYG)
_(lSG,tUG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,14,e,s,gg)){aTG.wxVkey=1
var oZG=_mz(z,'view',['bind:tap',15,'class',1,'data-content',2],[],e,s,gg)
var f1G=_n('view')
_rz(z,f1G,'class',18,e,s,gg)
var c2G=_oz(z,19,e,s,gg)
_(f1G,c2G)
_(oZG,f1G)
var h3G=_mz(z,'svg',['color',20,'icon',1,'size',2],[],e,s,gg)
_(oZG,h3G)
_(aTG,oZG)
}
aTG.wxXCkey=1
aTG.wxXCkey=3
_(oRG,lSG)
var o4G=_n('view')
_rz(z,o4G,'class',23,e,s,gg)
var c5G=_n('view')
_rz(z,c5G,'class',24,e,s,gg)
var l7G=_n('view')
_rz(z,l7G,'class',25,e,s,gg)
var t9G=_n('text')
var e0G=_oz(z,26,e,s,gg)
_(t9G,e0G)
_(l7G,t9G)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,27,e,s,gg)){a8G.wxVkey=1
var bAH=_n('view')
_rz(z,bAH,'class',28,e,s,gg)
var oBH=_n('view')
_rz(z,oBH,'class',29,e,s,gg)
var xCH=_oz(z,30,e,s,gg)
_(oBH,xCH)
_(bAH,oBH)
var oDH=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(bAH,oDH)
_(a8G,bAH)
}
a8G.wxXCkey=1
_(c5G,l7G)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,33,e,s,gg)){o6G.wxVkey=1
var fEH=_mz(z,'view',['bind:tap',34,'class',1],[],e,s,gg)
var hGH=_n('text')
_rz(z,hGH,'class',36,e,s,gg)
var oHH=_oz(z,37,e,s,gg)
_(hGH,oHH)
_(fEH,hGH)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,38,e,s,gg)){cFH.wxVkey=1
var cIH=_mz(z,'svg',['class',39,'color',1,'icon',2,'size',3],[],e,s,gg)
_(cFH,cIH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
_(o6G,fEH)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
_(o4G,c5G)
var oJH=_n('view')
_rz(z,oJH,'class',43,e,s,gg)
var lKH=_n('view')
_rz(z,lKH,'class',44,e,s,gg)
var aLH=_v()
_(lKH,aLH)
var tMH=function(bOH,eNH,oPH,gg){
var oRH=_n('view')
_rz(z,oRH,'class',47,bOH,eNH,gg)
var fSH=_oz(z,48,bOH,eNH,gg)
_(oRH,fSH)
_(oPH,oRH)
return oPH
}
aLH.wxXCkey=2
_2z(z,45,tMH,e,s,gg,aLH,'item','index','index')
_(oJH,lKH)
var cTH=_n('view')
_rz(z,cTH,'class',49,e,s,gg)
var hUH=_mz(z,'svg',['color',50,'icon',1,'size',2],[],e,s,gg)
_(cTH,hUH)
_(oJH,cTH)
var oVH=_n('view')
_rz(z,oVH,'class',53,e,s,gg)
var cWH=_v()
_(oVH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_n('view')
_rz(z,b3H,'class',56,aZH,lYH,gg)
var o4H=_oz(z,57,aZH,lYH,gg)
_(b3H,o4H)
_(t1H,b3H)
return t1H
}
cWH.wxXCkey=2
_2z(z,54,oXH,e,s,gg,cWH,'item','index','index')
_(oJH,oVH)
_(o4G,oJH)
_(oRG,o4G)
_(r,oRG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/booking-detail/components/appointment-card/appointment-card.wxml'] = [$gwx27_XC_3, './pages/query/order-detail/booking-detail/components/appointment-card/appointment-card.wxml'];else __wxAppCode__['pages/query/order-detail/booking-detail/components/appointment-card/appointment-card.wxml'] = $gwx27_XC_3( './pages/query/order-detail/booking-detail/components/appointment-card/appointment-card.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/query/order-detail/booking-detail/components/appointment-card/appointment-card.wxss'] = setCssToHead([".",[1],"appointment-card{background-color:#fff;border-radius:",[0,26],";margin:",[0,15]," auto 0;overflow:hidden;width:",[0,686],"}\n.",[1],"appointment-card .",[1],"header{background-color:#fff1d5;height:",[0,56],";-webkit-justify-content:space-between;justify-content:space-between;margin:0 auto;width:100%}\n.",[1],"appointment-card .",[1],"header,.",[1],"appointment-card .",[1],"header .",[1],"waybill-number-block{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"appointment-card .",[1],"header .",[1],"waybill-number-block{box-sizing:border-box;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;height:100%;-webkit-justify-content:flex-start;justify-content:flex-start;padding-left:",[0,20],";position:relative;width:",[0,470],"}\n.",[1],"appointment-card .",[1],"header .",[1],"waybill-number-block .",[1],"upmark-bg-black{height:100%;left:0;position:absolute;width:100%;z-index:0}\n.",[1],"appointment-card .",[1],"header .",[1],"waybill-number-block .",[1],"waybill-number-no{word-wrap:break-word;-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,22],";font-weight:700;height:100%;position:relative;white-space:nowrap;z-index:10}\n.",[1],"appointment-card .",[1],"header .",[1],"waybill-number-block .",[1],"icon-copy{display:block;padding:",[0,4]," ",[0,4]," ",[0,4]," ",[0,10],";position:relative;z-index:12}\n.",[1],"appointment-card .",[1],"header .",[1],"electronic-hot-zone{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,22],";font-weight:500;height:100%;-webkit-justify-content:flex-start;justify-content:flex-start;line-height:",[0,31],";padding:0 ",[0,20],";white-space:nowrap}\n.",[1],"appointment-card .",[1],"header .",[1],"icon-arrow-right{height:",[0,40],";margin-left:",[0,6],";width:",[0,40],"}\n.",[1],"appointment-card .",[1],"body{display:-webkit-flex;display:flex;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;height:",[0,144],";-webkit-justify-content:flex-start;justify-content:flex-start;width:100%}\n.",[1],"appointment-card .",[1],"body .",[1],"left{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:0 0 ",[0,295],";flex:0 0 ",[0,295],";-webkit-flex-flow:column nowrap;flex-flow:column nowrap;height:100%;-webkit-justify-content:center;justify-content:center;padding:0 ",[0,17],";position:relative;width:",[0,295],"}\n.",[1],"appointment-card .",[1],"body .",[1],"left .",[1],"status{color:#0f1214;font-size:",[0,34],";font-weight:700;line-height:",[0,48],";position:relative}\n.",[1],"appointment-card .",[1],"body .",[1],"left .",[1],"status .",[1],"status-bubble{background:linear-gradient(145.35deg,#fd573b 26.31%,#ff3a3a 79.57%);border-radius:",[0,33],";box-sizing:border-box;color:#fff;font-size:",[0,18],";font-weight:400;height:",[0,33],";line-height:",[0,33],";padding:0 ",[0,12],";position:absolute;right:0;text-align:center;top:",[0,2],";-webkit-transform:translate(50%,-100%);transform:translate(50%,-100%);width:",[0,78],";z-index:5}\n.",[1],"appointment-card .",[1],"body .",[1],"left .",[1],"status .",[1],"status-bubble-triangle{bottom:",[0,-10],";height:",[0,16],";left:50%;margin-left:",[0,-12.5],";position:absolute;width:",[0,25],"}\n.",[1],"appointment-card .",[1],"body .",[1],"left .",[1],"status .",[1],"status-bubble-txt{max-width:",[0,340],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"appointment-card .",[1],"body .",[1],"left .",[1],"status-detail{color:grey;font-size:",[0,22],";line-height:",[0,24],";text-align:center}\n.",[1],"appointment-card .",[1],"body .",[1],"left .",[1],"status-detail .",[1],"status-detail-icon{margin-left:",[0,6],"}\n.",[1],"appointment-card .",[1],"body .",[1],"left::after{background:linear-gradient(270deg,hsla(0,0%,93%,0),hsla(0,0%,85%,.214));content:\x22\x22;display:block;height:100%;position:absolute;right:",[0,-45],";width:",[0,45],";z-index:0}\n.",[1],"appointment-card .",[1],"body .",[1],"right{-webkit-align-items:center;align-items:center;box-sizing:border-box;color:#0f1214;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;font-size:",[0,26],";font-weight:700;-webkit-justify-content:center;justify-content:center;padding-left:",[0,42],";padding-right:",[0,15],";width:",[0,391],"}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"from-city{-webkit-flex:0 0 ",[0,110],";flex:0 0 ",[0,110],";margin-left:",[0,-20],";min-width:",[0,58],";overflow:hidden;width:",[0,110],"}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"from-city.",[1],"num-2{-webkit-flex-basis:",[0,58],";flex-basis:",[0,58],";margin-left:",[0,-15],";width:",[0,58],"}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"from-city.",[1],"num-3{-webkit-flex-basis:",[0,84],";flex-basis:",[0,84],";width:",[0,84],"}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"from-city.",[1],"num-4{-webkit-flex-basis:",[0,110],";flex-basis:",[0,110],";width:",[0,110],"}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"from-city.",[1],"num-5{-webkit-flex-basis:",[0,140],";flex-basis:",[0,140],";width:",[0,140],"}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"from-city.",[1],"two-rows .",[1],"city{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"to-city{box-sizing:border-box;-webkit-flex:1 1 auto;flex:1 1 auto;width:100%}\n.",[1],"appointment-card .",[1],"body .",[1],"right.",[1],"postal-addr .",[1],"to-city .",[1],"city{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"appointment-card .",[1],"body .",[1],"right .",[1],"from-city,.",[1],"appointment-card .",[1],"body .",[1],"right .",[1],"to-city{color:#0f1214;font-size:",[0,26],";font-weight:500;line-height:",[0,36],";overflow:hidden;text-align:center;white-space:nowrap}\n.",[1],"appointment-card .",[1],"body .",[1],"right .",[1],"from-city.",[1],"two-rows .",[1],"city,.",[1],"appointment-card .",[1],"body .",[1],"right .",[1],"to-city.",[1],"two-rows .",[1],"city{max-width:",[0,110],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"appointment-card .",[1],"body .",[1],"right .",[1],"status{margin:0 ",[0,16],"}\n",],undefined,{path:"./pages/query/order-detail/booking-detail/components/appointment-card/appointment-card.wxss"});
}