$gwx_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_67 || [];
function gz$gwx_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_67=true;
var x=['./components/tile-src/components/tile-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_67_1()
var oHY=_v()
_(r,oHY)
if(_oz(z,0,e,s,gg)){oHY.wxVkey=1
}
oHY.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/tile-src/components/tile-banner/index.wxml'] = [$gwx_XC_67, './components/tile-src/components/tile-banner/index.wxml'];else __wxAppCode__['components/tile-src/components/tile-banner/index.wxml'] = $gwx_XC_67( './components/tile-src/components/tile-banner/index.wxml' );
	;__wxRoute = "components/tile-src/components/tile-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/tile-src/components/tile-banner/index.js";define("components/tile-src/components/tile-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../adapter/index.js").wxAPI.navigateTo;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{bannerList:{type:Array,value:[],observer:function(e,r){Array.isArray(e)&&Array.isArray(r)&&e.length!==r.length&&this.setData({currentIndex:0})}},currentIndex:{type:Number,value:0}},ready:function(){var e=this;wx.createIntersectionObserver&&(this.intersectionBannerObserver=wx.createIntersectionObserver(this),this.intersectionBannerObserver.relativeToViewport().observe(".banner",(function(r){e.bannerAppear=r.intersectionRatio>0,e._showBanner()})))},pageLifetimes:{hide:function(){var e=this.data.bannerList.map((function(e){return r(r({},e),{},{showView:!1})}));this.setData({bannerList:e})}},methods:{_showBanner:function(){var t=this.data.bannerList,n=this.data.currentIndex;n<0||n>=t.length||this.bannerAppear&&!t[n].showView&&(this.setData(e({},"bannerList[".concat(n,"].showView"),!0)),this.triggerEvent("lx",{type:"onBannerView",payload:r(r({},t[n]),{},{index:n})}))},onTapBanner:function(e){var n=e.target.dataset.index,a=this.data.bannerList;a[n]&&a[n].h5_url&&t({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(a[n].h5_url)),notNeedAdapter:!1}),this.triggerEvent("lx",{type:"onBannerClick",payload:r(r({},a[n]),{},{index:n})})},onCurrentChange:function(e){var r=e.detail,t=r.current,n=r.source;"autoplay"!==n&&"touch"!==n||(this.setData({currentIndex:t}),this._showBanner())}}});
},{isPage:false,isComponent:true,currentFile:'components/tile-src/components/tile-banner/index.js'});require("components/tile-src/components/tile-banner/index.js");