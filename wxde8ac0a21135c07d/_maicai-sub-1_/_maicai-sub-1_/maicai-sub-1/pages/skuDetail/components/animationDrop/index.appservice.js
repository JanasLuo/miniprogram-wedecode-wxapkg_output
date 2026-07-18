$gwx62_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_3 || [];
function gz$gwx62_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBall']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_3=true;
var x=['./maicai-sub-1/pages/skuDetail/components/animationDrop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_3_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/pages/skuDetail/components/animationDrop/index.wxml'] = [$gwx62_XC_3, './maicai-sub-1/pages/skuDetail/components/animationDrop/index.wxml'];else __wxAppCode__['maicai-sub-1/pages/skuDetail/components/animationDrop/index.wxml'] = $gwx62_XC_3( './maicai-sub-1/pages/skuDetail/components/animationDrop/index.wxml' );
	;__wxRoute = "maicai-sub-1/pages/skuDetail/components/animationDrop/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/pages/skuDetail/components/animationDrop/index.js";define("maicai-sub-1/pages/skuDetail/components/animationDrop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../maicai/mt-app-adaptor").getApp,i=require("../../../../../maicai/utils/component"),a=require("../../../../../maicai/utils/wx-api");i({data:{showBall:!1},properties:{x:{type:Number},y:{type:Number},itemKey:{type:String},type:{type:String,value:"default"}},ready:function(){var i=this;this.animationYF=a.createAnimation({timingFunction:"ease-in"}),this.animationXF=a.createAnimation({timingFunction:"linear"}),this.sysInfo=t().page()._mall_common_system_info,this.cartIconRect=null,"detail"===this.data.type&&a.createSelectorQuery().select("#cart-icon").boundingClientRect((function(t){i.cartIconRect=t})).exec()},methods:{setTimeoutES6:function(t){return new Promise((function(i){setTimeout((function(){i()}),t)}))},createAnimation:function(){var t=this,i=this.data,a=i.x,e=i.y,n=i.type,o=void 0===n?"default":n;this.createAnimationInstance(!0,a,e);try{var s=this.sysInfo,r=s.windowHeight,c=s.windowWidth,m=0,u=0;switch(o){case"index":m=r,u=c/4*2.5;break;case"detail":m=r-40,this.cartIconRect&&(m=this.cartIconRect.top),u=100;break;default:m=r,u=40}console.error("起点："+a+","+e+"；终点："+u+","+m),this.setTimeoutES6(200).then((function(){return t.createAnimationInstance(!1,u,m,e),t.setTimeoutES6(420)})).then((function(){t.setData({showBall:!1}),t.triggerEvent("deletecartarray",{key:t.data.itemKey})}))}catch(t){this.setData({showBall:!1})}},createAnimationInstance:function(t,i,a,e){var n=this;this.animationXF.translateX(i).step({duration:t?0:400}),t?(this.animationYF.translateY(a).step({duration:0}),this.setTimeoutES6(100).then((function(){n.setData({showBall:!0})})),this.setData({animationX:this.animationXF.export(),animationY:this.animationYF.export()})):(this.animationYF.translateY(e-20).step({duration:80}),this.setData({animationY:this.animationYF.export(),animationX:this.animationXF.export()}),this.setTimeoutES6(100).then((function(){n.animationYF.translateY(a).step({duration:320}),n.setData({animationY:n.animationYF.export()})})))}}});
},{isPage:false,isComponent:true,currentFile:'maicai-sub-1/pages/skuDetail/components/animationDrop/index.js'});require("maicai-sub-1/pages/skuDetail/components/animationDrop/index.js");