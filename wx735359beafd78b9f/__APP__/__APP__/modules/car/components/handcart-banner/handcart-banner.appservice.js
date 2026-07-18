$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner'])
Z([[2,'>'],[[6],[[7],[3,'cardDataList']],[3,'length']],[1,1]])
Z([3,'switchPage'])
Z([3,'swiper'])
Z([[6],[[7],[3,'cardDataList']],[1,0]])
Z([3,'page0'])
Z([[6],[[7],[3,'cardDataList']],[1,1]])
Z([3,'page1'])
Z(z[4])
Z(z[5])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./modules/car/components/handcart-banner/handcart-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var cMK=_n('view')
_rz(z,cMK,'class',0,e,s,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,1,e,s,gg)){oNK.wxVkey=1
var aPK=_mz(z,'swiper',['bindanimationfinish',2,'class',1],[],e,s,gg)
var tQK=_mz(z,'card',['cardData',4,'id',1],[],e,s,gg)
_(aPK,tQK)
var eRK=_mz(z,'card',['cardData',6,'id',1],[],e,s,gg)
_(aPK,eRK)
_(oNK,aPK)
}
else{oNK.wxVkey=2
var bSK=_mz(z,'card',['cardData',8,'id',1],[],e,s,gg)
_(oNK,bSK)
}
var lOK=_v()
_(cMK,lOK)
if(_oz(z,10,e,s,gg)){lOK.wxVkey=1
}
oNK.wxXCkey=1
oNK.wxXCkey=3
oNK.wxXCkey=3
lOK.wxXCkey=1
_(r,cMK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/handcart-banner/handcart-banner.wxml'] = [$gwx_XC_26, './modules/car/components/handcart-banner/handcart-banner.wxml'];else __wxAppCode__['modules/car/components/handcart-banner/handcart-banner.wxml'] = $gwx_XC_26( './modules/car/components/handcart-banner/handcart-banner.wxml' );
	;__wxRoute = "modules/car/components/handcart-banner/handcart-banner";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/handcart-banner/handcart-banner.js";define("modules/car/components/handcart-banner/handcart-banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=null,e=null;Component({properties:{cardDataList:{type:Array,value:[]}},data:{currentPage:0},attached:function(){console.log("attached")},detached:function(){console.log("detached")},methods:{startInter:function(){this.setCurrentPlay(0)},stopInter:function(){var n,l,o,a;console.log("stopInter"),t=this.selectComponent("#page0"),e=this.selectComponent("#page1"),null===(n=t)||void 0===n||null===(l=n.stopAndResetInter)||void 0===l||l.call(n),null===(o=e)||void 0===o||null===(a=o.stopAndResetInter)||void 0===a||a.call(o)},switchPage:function(t){console.log("switchPage: ",JSON.stringify(t.detail)),this.setCurrentPlay(t.detail.current)},setCurrentPlay:function(n){var l=this;this.setData({currentPage:n},(function(){var n,o,a,s,r,i,c,u;(t=l.selectComponent("#page0"),e=l.selectComponent("#page1"),0==l.data.currentPage)?(null===(n=t)||void 0===n||null===(o=n.restartInter)||void 0===o||o.call(n),null===(a=e)||void 0===a||null===(s=a.stopAndResetInter)||void 0===s||s.call(a)):(null===(r=e)||void 0===r||null===(i=r.restartInter)||void 0===i||i.call(r),null===(c=t)||void 0===c||null===(u=c.stopAndResetInter)||void 0===u||u.call(c))}))}},tmsAutoReport:!0,tmsReportEvents:[{name:"switchPage",type:"bind:animationfinish"}],tmsComponentName:"handcart-banner"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/handcart-banner/handcart-banner.js'});require("modules/car/components/handcart-banner/handcart-banner.js");