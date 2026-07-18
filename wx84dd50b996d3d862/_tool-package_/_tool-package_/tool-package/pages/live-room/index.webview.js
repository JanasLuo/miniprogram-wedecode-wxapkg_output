$gwx10_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_76 || [];
function gz$gwx10_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live__container'])
Z([3,'swiperChange'])
Z([3,'live__swiper'])
Z([3,'300'])
Z([1,true])
Z([[7],[3,'liveRoomList']])
Z([3,'roomId'])
Z([3,'live__swiper__item'])
Z([3,'refreshClick'])
Z([[7],[3,'liveRoomCurrent']])
Z([a,[3,'livechannel__'],[[7],[3,'index']]])
Z(z[10][2])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([[6],[[7],[3,'liveRoomList']],[3,'length']])
Z([3,'liveInfo'])
Z([3,'liveGoods'])
Z([3,'liveUserRangking'])
Z([3,'reloadClick'])
Z([3,'liveAnchorRanking'])
Z([3,'appInquiry'])
Z([3,'2000'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'2001'])
Z([3,'appGuideResubscribe'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_76=true;
var x=['./tool-package/pages/live-room/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_76_1()
var hQQC=_n('view')
_rz(z,hQQC,'class',0,e,s,gg)
var oRQC=_mz(z,'swiper',['bindchange',1,'class',1,'duration',2,'vertical',3],[],e,s,gg)
var cSQC=_v()
_(oRQC,cSQC)
var oTQC=function(aVQC,lUQC,tWQC,gg){
var bYQC=_n('swiper-item')
_rz(z,bYQC,'class',7,aVQC,lUQC,gg)
var oZQC=_mz(z,'channel',['bind:refresh',8,'current',1,'id',2,'index',3,'itemdata',4],[],aVQC,lUQC,gg)
_(bYQC,oZQC)
_(tWQC,bYQC)
return tWQC
}
cSQC.wxXCkey=4
_2z(z,5,oTQC,e,s,gg,cSQC,'item','index','roomId')
_(hQQC,oRQC)
_(r,hQQC)
var cPQC=_v()
_(r,cPQC)
if(_oz(z,13,e,s,gg)){cPQC.wxVkey=1
var x1QC=_n('live-info')
_rz(z,x1QC,'id',14,e,s,gg)
_(cPQC,x1QC)
var o2QC=_n('live-goods')
_rz(z,o2QC,'id',15,e,s,gg)
_(cPQC,o2QC)
var f3QC=_n('live-rank-user')
_rz(z,f3QC,'id',16,e,s,gg)
_(cPQC,f3QC)
var c4QC=_mz(z,'live-rank-anchor',['bind:reload',17,'id',1],[],e,s,gg)
_(cPQC,c4QC)
var h5QC=_mz(z,'app-inquiry',['id',19,'zIndex',1],[],e,s,gg)
_(cPQC,h5QC)
var o6QC=_mz(z,'app-user-login',['bind:success',21,'id',1,'zIndex',2],[],e,s,gg)
_(cPQC,o6QC)
var c7QC=_n('app-guide-resubscribe')
_rz(z,c7QC,'id',24,e,s,gg)
_(cPQC,c7QC)
}
var o8QC=_n('app-privacy-setting')
_rz(z,o8QC,'id',25,e,s,gg)
_(r,o8QC)
cPQC.wxXCkey=1
cPQC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/index.wxml'] = [$gwx10_XC_76, './tool-package/pages/live-room/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/index.wxml'] = $gwx10_XC_76( './tool-package/pages/live-room/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tool-package/pages/live-room/index.wxss'] = setCssToHead(["body{background-color:#000}\n.",[1],"live__container,.",[1],"live__swiper,.",[1],"live__swiper__item{height:100vh;width:100vw}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tool-package/pages/live-room/index.wxss:1:1)",{path:"./tool-package/pages/live-room/index.wxss"});
}