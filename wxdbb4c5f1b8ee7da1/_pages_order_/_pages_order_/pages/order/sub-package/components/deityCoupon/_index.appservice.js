$gwx8_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_16 || [];
function gz$gwx8_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'deityData']],[3,'moviePosterUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_16=true;
var x=['./pages/order/sub-package/components/deityCoupon/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_16_1()
var lKO=_v()
_(r,lKO)
if(_oz(z,0,e,s,gg)){lKO.wxVkey=1
}
lKO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sub-package/components/deityCoupon/_index.wxml'] = [$gwx8_XC_16, './pages/order/sub-package/components/deityCoupon/_index.wxml'];else __wxAppCode__['pages/order/sub-package/components/deityCoupon/_index.wxml'] = $gwx8_XC_16( './pages/order/sub-package/components/deityCoupon/_index.wxml' );
	;__wxRoute = "pages/order/sub-package/components/deityCoupon/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sub-package/components/deityCoupon/_index.js";define("pages/order/sub-package/components/deityCoupon/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t};getApp().MovieComponent({properties:{deityData:{type:Object,value:{}},tipText:{type:String,value:""},tipMoney:{type:String,value:""},bid:{type:String,value:""},index:{type:String,value:""}},data:{},attached:function(){var t=this.data,e=t.index,a={custom:{activity_id:t.deityData.activityId,good_index:e,button:"0未领劵"}};this.stats("view","b_movie_77bi5cs9_mv",a)},methods:{onShowExpandModal:function(e){var a=this.data.bid,i=e.currentTarget.dataset.activityId,r=e.currentTarget.dataset.activityCode,n=e.currentTarget.dataset.activityValue,o=e.currentTarget.dataset.maxCount,d=e.currentTarget.dataset.movieLimitDesc,s=e.currentTarget.dataset.amountThreshold,c=e.currentTarget.dataset.index,u={status:"0未领劵",good_index:c,custom:{activity_id:i,good_index:c}};this.setTag("movie",function(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}({},"b_movie_qs5rbyb5_mv",Object.assign({bid:a},u))),this.stats(a,t({},u)),this.triggerEvent("onShowExpandModal",{activityId:i,activityCode:r,activityValue:n,maxCount:o,movieLimitDesc:d,amountThreshold:s})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/sub-package/components/deityCoupon/_index.js'});require("pages/order/sub-package/components/deityCoupon/_index.js");