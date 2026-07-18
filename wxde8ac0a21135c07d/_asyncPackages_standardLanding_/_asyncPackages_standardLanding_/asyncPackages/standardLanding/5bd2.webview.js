$gwx43_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_19 || [];
function gz$gwx43_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isCatchTouchMove']],[1,'handleTouchMove'],[1,'']])
Z([a,[3,'bitc-pop bitc-pop--'],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'bitc-pop--show'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'hidden']],[1,'bitc-pop--hide'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'slideAnimation']],[1,'slide-animation'],[1,'']]])
Z([a,[3,'--bottom:'],[[12],[[6],[[7],[3,'tools']],[3,'calBottom']],[[5],[[5],[[5],[[5],[[7],[3,'isIpx']]],[[7],[3,'type']]],[[7],[3,'isShowIpxBar']]],[[7],[3,'isShowTabBarBlock']]]],[3,';'],[[7],[3,'popupStyle']],[3,';']])
Z([[7],[3,'showMask']])
Z([3,'handleMaskClick'])
Z([1,true])
Z([a,[3,'bitc-pop__mask '],[[2,'?:'],[[7],[3,'showOverlay']],[1,''],[1,'bitc-pop__mask--hide']]])
Z([a,[3,'z-index: var(--bitc-pop-base-z-index, '],[[7],[3,'zIndex']],[3,'); '],[[7],[3,'maskStyle']]])
Z([a,[3,'bitc-pop__container '],[[2,'?:'],[[7],[3,'isShowTabBarBlock']],[1,'has-custom-tab-bar'],[1,'']],z[1][3],[[2,'?:'],[[7],[3,'isIpx']],[1,'ipx'],[1,'']],z[1][3],[[2,'?:'],[[7],[3,'isShowIpxBar']],[1,''],[1,'ipx-bar-hidden']],z[1][3],[[2,'?:'],[[7],[3,'hideAnimation']],[1,'no-animation'],[1,'']],z[1][3],[[2,'?:'],[[2,'&&'],[[7],[3,'useLegacySlideAnimation']],[[7],[3,'isAndroid']]],[1,'legacy-mode'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'isFullScreen']],[1,'width:100%;'],[1,'']],[3,'; z-index: var(--bitc-pop-base-z-index, '],z[7][2],z[7][3],[[7],[3,'containerStyle']],z[2][3]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isIpx']],[[7],[3,'show']]],[[2,'==='],[[7],[3,'type']],[1,'bottom']]],[[7],[3,'isShowIpxBar']]])
Z([a,[[2,'?:'],[[7],[3,'isIpx']],[1,'fix-iphonex-bottom-fixed'],[1,'']],z[1][3],z[8][2]])
Z([a,[3,'background: '],[[7],[3,'customIpxBarColor']],z[9][2],z[7][2],[3,');']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_19=true;
var x=['./asyncPackages/standardLanding/5bd2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_19_1()
var eVU=_mz(z,'view',['catch:touchmove',0,'class',1,'style',1],[],e,s,gg)
var bWU=_v()
_(eVU,bWU)
if(_oz(z,3,e,s,gg)){bWU.wxVkey=1
var oXU=_mz(z,'view',['bind:tap',4,'catch:touchmove',1,'class',2,'style',3],[],e,s,gg)
_(bWU,oXU)
}
var xYU=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oZU=_n('slot')
_(xYU,oZU)
_(eVU,xYU)
bWU.wxXCkey=1
_(r,eVU)
var tUU=_v()
_(r,tUU)
if(_oz(z,10,e,s,gg)){tUU.wxVkey=1
var f1U=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
_(tUU,f1U)
}
tUU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/5bd2.wxml'] = [$gwx43_XC_19, './asyncPackages/standardLanding/5bd2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/5bd2.wxml'] = $gwx43_XC_19( './asyncPackages/standardLanding/5bd2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/5bd2.wxss'] = setCssToHead([".",[1],"bitc-pop{display:none}\n.",[1],"bitc-pop__mask{background:rgba(0,0,0,.8);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99}\n.",[1],"bitc-pop__mask--hide{background:transparent}\n.",[1],"bitc-pop__container{left:50%;opacity:0;position:fixed;top:50%;transform:translate3d(-50%,-50%,0);transform-origin:center}\n.",[1],"bitc-pop--show{display:block}\n.",[1],"bitc-pop--show .",[1],"bitc-pop__container{opacity:1}\n.",[1],"bitc-pop--show .",[1],"bitc-pop__mask{display:block}\n.",[1],"bitc-pop--show.",[1],"slide-animation .",[1],"bitc-pop__container{animation:pop-in .35s ease-in-out forwards;will-change:transform}\n.",[1],"bitc-pop--show.",[1],"slide-animation .",[1],"bitc-pop__mask{animation:fade-in .35s ease-in-out forwards}\n.",[1],"bitc-pop--hide.",[1],"slide-animation{display:block}\n.",[1],"bitc-pop--hide.",[1],"slide-animation .",[1],"bitc-pop__container{animation:pop-out .15s ease-in-out forwards}\n.",[1],"bitc-pop--hide.",[1],"slide-animation .",[1],"bitc-pop__mask{animation:fade-out .15s ease-in-out forwards;display:block}\n.",[1],"no-animation{transition:none}\n.",[1],"bitc-pop--left .",[1],"bitc-pop__container{left:0;top:50%;transform:translate3d(-100%,-50%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--left .",[1],"bitc-pop__container{transform:translate3d(0,-50%,0)}\n.",[1],"bitc-pop--right .",[1],"bitc-pop__container{left:auto;right:0;top:50%;transform:translate3d(100%,-50%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--right .",[1],"bitc-pop__container{transform:translate3d(0,-50%,0)}\n.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container{bottom:0;left:50%;top:auto;transform:translate3d(-50%,100%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx{bottom:",[0,68],"}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx.",[1],"has-custom-tab-bar{bottom:",[0,168],"}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx-bar-hidden{bottom:0}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx-bar-hidden.",[1],"has-custom-tab-bar{bottom:",[0,98],"}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container{transform:translate3d(-50%,0,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"has-custom-tab-bar{bottom:",[0,98],"}\n.",[1],"bitc-pop--top .",[1],"bitc-pop__container{left:50%;top:0;transform:translate3d(-50%,-100%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--top .",[1],"bitc-pop__container{transform:translate3d(-50%,0,0)}\n.",[1],"bitc-pop--top_center .",[1],"bitc-pop__container{left:50%;top:0;transform:translate3d(-50%,-100%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--top_center .",[1],"bitc-pop__container{top:50%;transform:translate3d(-50%,-50%,0)}\n.",[1],"bitc-pop--bottom_bottom .",[1],"bitc-pop__container,.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom_bottom .",[1],"bitc-pop__container{bottom:0;left:50%;top:auto;transform:translate3d(-50%,0,0)}\n.",[1],"fix-iphonex-bottom-fixed{background:#fff;bottom:0;height:",[0,80],"!important;left:0;position:fixed;width:100%;z-index:101}\n.",[1],"fix-iphonex-bottom-fixed.",[1],"has-custom-tab-bar{height:",[0,168],"!important}\n@keyframes pop-in{0%{transform:translate3d(-50%,250%,0)}\nto{transform:translate3d(-50%,0,0)}\n}@keyframes pop-out{0%{transform:translate3d(-50%,0,0)}\nto{transform:translate3d(-50%,150%,0)}\n}@keyframes fade-in{0%{opacity:0}\nto{opacity:1}\n}@keyframes fade-out{0%{opacity:1}\nto{opacity:0}\n}",],undefined,{path:"./asyncPackages/standardLanding/5bd2.wxss"});
}