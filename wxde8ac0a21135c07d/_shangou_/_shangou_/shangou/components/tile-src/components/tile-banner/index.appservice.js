$gwx56_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_64 || [];
function gz$gwx56_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner-wrap'])
Z([1,true])
Z([3,'onCurrentChange'])
Z(z[1])
Z([3,'banner swiper-box'])
Z([[7],[3,'currentIndex']])
Z([[7],[3,'bannerList']])
Z([3,'onTapBanner'])
Z([3,'banner-item'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'banner_pic_url']])
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_64=true;
var x=['./shangou/components/tile-src/components/tile-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_64_1()
var lC4=_n('view')
_rz(z,lC4,'class',0,e,s,gg)
var tE4=_mz(z,'swiper',['autoplay',1,'bindchange',1,'circular',2,'class',3,'current',4],[],e,s,gg)
var eF4=_v()
_(tE4,eF4)
var bG4=function(xI4,oH4,oJ4,gg){
var cL4=_mz(z,'image',['bind:tap',7,'class',1,'data-index',2,'src',3],[],xI4,oH4,gg)
_(oJ4,cL4)
return oJ4
}
eF4.wxXCkey=4
_2z(z,6,bG4,e,s,gg,eF4,'item','index','')
_(lC4,tE4)
var aD4=_v()
_(lC4,aD4)
if(_oz(z,11,e,s,gg)){aD4.wxVkey=1
}
aD4.wxXCkey=1
_(r,lC4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/tile-src/components/tile-banner/index.wxml'] = [$gwx56_XC_64, './shangou/components/tile-src/components/tile-banner/index.wxml'];else __wxAppCode__['shangou/components/tile-src/components/tile-banner/index.wxml'] = $gwx56_XC_64( './shangou/components/tile-src/components/tile-banner/index.wxml' );
	;__wxRoute = "shangou/components/tile-src/components/tile-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/tile-src/components/tile-banner/index.js";define("shangou/components/tile-src/components/tile-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=(e(require("../../../../app.js")),require("../../../../adapter/index.js")),a=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),i=n.wxAPI.navigateTo;Component({properties:{bannerList:{type:Array,value:[],observer:function(e,r){Array.isArray(e)&&Array.isArray(r)&&e.length!==r.length&&this.setData({currentIndex:0})}},currentIndex:{type:Number,value:0}},ready:function(){var e=this;a.createIntersectionObserver&&(this.intersectionBannerObserver=a.createIntersectionObserver(this),this.intersectionBannerObserver.relativeToViewport().observe(".banner",(function(r){e.bannerAppear=r.intersectionRatio>0,e._showBanner()})))},pageLifetimes:{hide:function(){var e=this.data.bannerList.map((function(e){return t(t({},e),{},{showView:!1})}));this.setData({bannerList:e})}},methods:{_showBanner:function(){var e=this.data.bannerList,n=this.data.currentIndex;n<0||n>=e.length||this.bannerAppear&&!e[n].showView&&(this.setData(r({},"bannerList[".concat(n,"].showView"),!0)),this.triggerEvent("lx",{type:"onBannerView",payload:t(t({},e[n]),{},{index:n})}))},onTapBanner:function(e){var r=e.target.dataset.index,n=this.data.bannerList;n[r]&&n[r].h5_url&&i({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(n[r].h5_url)),notNeedAdapter:!1}),this.triggerEvent("lx",{type:"onBannerClick",payload:t(t({},n[r]),{},{index:r})})},onCurrentChange:function(e){var r=e.detail,t=r.current,n=r.source;"autoplay"!==n&&"touch"!==n||(this.setData({currentIndex:t}),this._showBanner())}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/tile-src/components/tile-banner/index.js'});require("shangou/components/tile-src/components/tile-banner/index.js");