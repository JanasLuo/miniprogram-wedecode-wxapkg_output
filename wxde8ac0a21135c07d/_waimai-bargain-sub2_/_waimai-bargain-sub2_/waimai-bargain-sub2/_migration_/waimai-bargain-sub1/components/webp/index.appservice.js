$gwx47_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_56 || [];
function gz$gwx47_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'webpLoadError'])
Z([3,'webpLoadSuccess'])
Z([3,'webp webp-image custom-image-style'])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'loadFail']]],[[7],[3,'computedSrc']],[[7],[3,'defaultImgSrc']]])
Z([[7],[3,'imageStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_56=true;
var x=['./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_56_1()
var a64=_mz(z,'image',['binderror',0,'bindload',1,'class',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(r,a64)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.wxml'] = [$gwx47_XC_56, './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.wxml'] = $gwx47_XC_56( './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.js";define("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default,r=require("../../../../../@babel/runtime/helpers/slicedToArray"),a=e(require("../../../../../waimai-bargain-sub1/components/webp/webp.js")),t=require("../../../../../waimai-bargain-sub1/utils/warden.config.js");(0,require("../../../../../waimai-bargain-sub1/adapter/base/baseComponent/index.js").baseComponent)({externalClasses:["custom-image-style"],properties:{src:{type:String,value:"",observer:function(e){this.setSrc(e)}},size:{type:String,value:"",observer:function(e){var a="";if(e){var t=e.split(","),i=r(t,3),s=i[0],o=i[1],n=i[2];s&&(a+="width:".concat(s,"rpx;")),o&&(a+="height:".concat(o,"rpx;")),n&&(a+="border-radius:".concat(/%$/.test(n)?n:"".concat(n,"rpx"),";"))}this.setData({imageStyle:a})}},defaultImgSrc:{type:String,value:""},mode:{type:String,value:"scaleToFill"},lazyLoad:{type:Boolean,value:!1}},data:{computedSrc:"",loadFail:!1,imageStyle:""},methods:{setSrc:function(e){this.setData({computedSrc:(0,a.default)(e,this.data.size)})},webpLoadError:function(e){var r=e.detail;this.setData({loadFail:!0}),(0,t.customError)({level:t.LEVEL.WARN,error_level_sub:"webpImageError",content:{message:"image load error, src: ".concat(this.data.computedSrc),error:r?r.errMsg:void 0}}),this.triggerEvent("error"),this.$base_imageOnError(e)},webpLoadSuccess:function(){this.triggerEvent("load")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.js'});require("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/webp/index.js");