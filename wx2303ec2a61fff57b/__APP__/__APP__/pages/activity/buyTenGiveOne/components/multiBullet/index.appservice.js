$gwx_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_86 || [];
function gz$gwx_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_86=true;
var x=['./pages/activity/buyTenGiveOne/components/multiBullet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_86_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/buyTenGiveOne/components/multiBullet/index.wxml'] = [$gwx_XC_86, './pages/activity/buyTenGiveOne/components/multiBullet/index.wxml'];else __wxAppCode__['pages/activity/buyTenGiveOne/components/multiBullet/index.wxml'] = $gwx_XC_86( './pages/activity/buyTenGiveOne/components/multiBullet/index.wxml' );
	;__wxRoute = "pages/activity/buyTenGiveOne/components/multiBullet/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/buyTenGiveOne/components/multiBullet/index.js";define("pages/activity/buyTenGiveOne/components/multiBullet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("@/config/env").OSS_URL;Component({properties:{bulletList:{type:Array,value:[],observer:"_handleData"},line:{type:Number,value:1},duration:{type:Number,value:20},delayTime:{type:Number,value:.5},isClickStopAnimate:{type:Boolean,value:!1},animateStatus:{type:Boolean,value:!0,observer:"_setAnimateStatus"}},data:{startAnimate:!0,handleBulletList:[],isInit:!1,ossUrl:t},pageLifetimes:{show:function(){var t=this,e=this.data,a=e.isClickStopAnimate,i=e.animateStatus;if(a&&i)var n=setTimeout((function(){t.data.startAnimate||t.setData({startAnimate:!0}),clearTimeout(n)}),500)}},methods:{_setAnimateStatus:function(){var t=this.data.animateStatus;this.setData({startAnimate:t})},_handleData:function(){for(var t=this,e=this.data,a=e.bulletList,i=e.line,n=[],s=0;s<i;s++)n.push({data:[]});a.forEach((function(t,e){n[function(t){return t%i}(e)].data.push(t)})),this.setData({handleBulletList:n},(function(){t._getBulletThrottle()}))},_getBulletThrottle:function(){var t=this;this.createSelectorQuery().selectAll(".z-bullet-list-container").boundingClientRect((function(e){t._initBullet(e)})).exec()},_initBullet:function(t){var e=this.data.duration,a=t[0].width/e,i=this.data.handleBulletList.map((function(e,i){return e.throttleLeft=t[i].width,e.duration=function(e){return(t[e].width/a*2.5).toFixed(2)>5?(t[e].width/a*2.5).toFixed(2):5}(i),console.log(e),e}));this.setData({isInit:!0,handleBulletList:i})},bindTapBullet:function(t){this.data.isClickStopAnimate&&this.setData({startAnimate:!1});var e=t.currentTarget.dataset.val;this.triggerEvent("click",{data:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/buyTenGiveOne/components/multiBullet/index.js'});require("pages/activity/buyTenGiveOne/components/multiBullet/index.js");