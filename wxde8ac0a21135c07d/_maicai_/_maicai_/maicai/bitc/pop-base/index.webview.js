$gwx61_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_5 || [];
function gz$gwx61_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inited']])
Z([a,[3,'bitc-pop bitc-pop--'],[[7],[3,'type']],[3,' '],[[12],[[6],[[7],[3,'func']],[3,'getPopClass']],[[5],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'platform']]],[[7],[3,'isInTabPage']]],[[7],[3,'isHomePage']]]]])
Z([[2,'?:'],[[7],[3,'display']],[1,''],[1,'display: none;']])
Z([[7],[3,'showMask']])
Z([3,'handleMaskClick'])
Z([a,[3,'bitc-pop__mask '],[[2,'?:'],[[7],[3,'status']],[[2,'+'],[1,'bitc-pop__mask--'],[[7],[3,'status']]],[1,'']]])
Z([a,[3,'z-index:'],[[7],[3,'zIndex']],[3,'; -webkit-transition-duration: '],[[7],[3,'duration']],[3,'ms; transition-duration: '],[[7],[3,'duration']],[3,'ms; '],[[7],[3,'maskStyle']]])
Z([a,[3,'bitc-pop__container '],[[2,'?:'],[[7],[3,'canShowIpxBar']],[1,'ipx'],[1,'']],z[1][3],[[2,'?:'],[[7],[3,'status']],[[2,'+'],[1,'bitc-pop__container--'],[[7],[3,'status']]],[1,'']],z[1][3],[[2,'?:'],[[2,'&&'],[[7],[3,'isHomePage']],[[2,'!'],[[7],[3,'display']]]],[1,'pop-hide'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'isFullScreen']],[1,'width:100%;'],[1,'']],[3,'; z-index:'],z[6][2],z[6][3],z[6][4],z[6][5],z[6][4],z[6][7],[[7],[3,'containerStyle']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'wxmtPlaceholder']],[[2,'==='],[[7],[3,'type']],[1,'bottom']]],[[2,'==='],[[7],[3,'platform']],[1,'wxmt']]],[[7],[3,'isInTabPage']]])
Z([3,'wxmt-placeholder'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'canShowIpxBar']],[[7],[3,'display']]],[[2,'==='],[[7],[3,'type']],[1,'bottom']]])
Z([3,'fix-iphonex-bottom-fixed'])
Z([a,z[6][1],z[6][2],[3,';'],[[7],[3,'ipxBarStyle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_5=true;
var x=['./maicai/bitc/pop-base/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_5_1()
var oNC=_v()
_(r,oNC)
if(_oz(z,0,e,s,gg)){oNC.wxVkey=1
var oPC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,3,e,s,gg)){fQC.wxVkey=1
var cRC=_mz(z,'view',['bind:tap',4,'class',1,'style',2],[],e,s,gg)
_(fQC,cRC)
}
var hSC=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var cUC=_n('slot')
_(hSC,cUC)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,9,e,s,gg)){oTC.wxVkey=1
var oVC=_n('view')
_rz(z,oVC,'class',10,e,s,gg)
_(oTC,oVC)
}
oTC.wxXCkey=1
_(oPC,hSC)
fQC.wxXCkey=1
_(oNC,oPC)
}
var xOC=_v()
_(r,xOC)
if(_oz(z,11,e,s,gg)){xOC.wxVkey=1
var lWC=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
_(xOC,lWC)
}
oNC.wxXCkey=1
xOC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/bitc/pop-base/index.wxml'] = [$gwx61_XC_5, './maicai/bitc/pop-base/index.wxml'];else __wxAppCode__['maicai/bitc/pop-base/index.wxml'] = $gwx61_XC_5( './maicai/bitc/pop-base/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/bitc/pop-base/index.wxss'] = setCssToHead([".",[1],"bitc-pop__mask{background:rgba(0,0,0,.8);bottom:0;left:0;opacity:1;position:fixed;right:0;top:0;transition-property:opacity;transition-timing-function:ease;z-index:99}\n.",[1],"bitc-pop__mask--enter,.",[1],"bitc-pop__mask--leave{opacity:0}\n.",[1],"bitc-pop__container{position:fixed;transform-origin:center;transition-property:transform;transition-timing-function:ease}\n.",[1],"bitc-pop__container.",[1],"pop-hide{animation:pop-hide .2s ease-out}\n.",[1],"bitc-pop--center .",[1],"bitc-pop__container{left:50%;top:50%;transform:translate3d(-50%,-50%,0) scale(1)}\n.",[1],"bitc-pop--center .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--center .",[1],"bitc-pop__container--leave{transform:translate3d(-50%,-50%,0) scale(0)}\n.",[1],"bitc-pop--center-wxmt .",[1],"bitc-pop__container{left:50%;top:calc(50% - ",[0,98],");transform:translate3d(-50%,-50%,0) scale(1)}\n.",[1],"bitc-pop--center-wxmt .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--center-wxmt .",[1],"bitc-pop__container--leave{transform:translate3d(-50%,-50%,0) scale(0)}\n.",[1],"bitc-pop--center-wxmt-home .",[1],"bitc-pop__container{left:50%;top:calc(55% - ",[0,98],");transform:translate3d(-50%,-50%,0) scale(1)}\n.",[1],"bitc-pop--center-wxmt-home .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--center-wxmt-home .",[1],"bitc-pop__container--leave{transform:translate3d(-50%,-50%,0) scale(0)}\n.",[1],"bitc-pop--left .",[1],"bitc-pop__container{left:0;top:50%;transform:translate3d(0,-50%,0)}\n.",[1],"bitc-pop--left .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--left .",[1],"bitc-pop__container--leave{transform:translate3d(-100%,-50%,0)}\n.",[1],"bitc-pop--right .",[1],"bitc-pop__container{left:auto;right:0;top:50%;transform:translate3d(0,-50%,0)}\n.",[1],"bitc-pop--right .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--right .",[1],"bitc-pop__container--leave{transform:translate3d(100%,-50%,0)}\n.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container{bottom:0;left:50%;top:auto;transform:translate3d(-50%,0,0)}\n.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container--leave{transform:translate3d(-50%,100%,0)}\n.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx{bottom:",[0,68],"}\n.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx-bar-hidden{bottom:0}\n.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container .",[1],"wxmt-placeholder{height:",[0,98],"}\n.",[1],"bitc-pop--top .",[1],"bitc-pop__container{left:50%;top:0;transform:translate3d(-50%,0,0)}\n.",[1],"bitc-pop--top .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--top .",[1],"bitc-pop__container--leave{transform:translate3d(-50%,-100%,0)}\n.",[1],"bitc-pop--top_center .",[1],"bitc-pop__container{left:50%;top:50%;transform:translate3d(-50%,-50%,0)}\n.",[1],"bitc-pop--top_center .",[1],"bitc-pop__container--enter,.",[1],"bitc-pop--top_center .",[1],"bitc-pop__container--leave{top:0;transform:translate3d(-50%,-100%,0)}\n.",[1],"fix-iphonex-bottom-fixed{background:#fff;bottom:0;height:",[0,68],"!important;left:0;position:fixed;width:100%;z-index:101}\n@keyframes pop-hide{0%{transform:scale(1)}\nto{transform:scale(.6)}\n}",],undefined,{path:"./maicai/bitc/pop-base/index.wxss"});
}