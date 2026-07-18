$gwx63_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_79 || [];
function gz$gwx63_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoadError'])
Z([3,'onLoadSuccess'])
Z([3,'onImageClick'])
Z([[2,'||'],[[7],[3,'retrySrc']],[[12],[[6],[[7],[3,'module']],[3,'getImageUrl']],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'venusParams']]],[[7],[3,'pixelRatio']]],[[7],[3,'screenWidth']]],[[7],[3,'isWx']]]]])
Z([[7],[3,'imageId']])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[2,'?:'],[[7],[3,'isWx']],[1,''],[[7],[3,'placeholder']]])
Z([[7],[3,'showMenuByLongpress']])
Z(z[3])
Z([a,[3,'width: 100%;height: 100%;'],[[7],[3,'imageStyle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_79=true;
var x=['./sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_79_1()
var aH7=_mz(z,'image',['webp',-1,'binderror',0,'bindload',1,'bindtap',1,'data-url',2,'id',3,'lazyLoad',4,'mode',5,'placeholder',6,'showMenuByLongpress',7,'src',8,'style',9],[],e,s,gg)
_(r,aH7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.wxml'] = [$gwx63_XC_79, './sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.wxml'] = $gwx63_XC_79( './sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/component/image-view-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.js";define("sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../base/owl/owl-debounce-report.js"),t=e(require("../../../base/system-info.js")),i=require("./type.js"),a=require("./generate-retry-urls.js"),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),s=["Operation cancelled by user during sending the request","Operation cancelled by user during querying the cache"];Component({behaviors:[],properties:{src:{type:String,value:"",observer:function(e){this.reportHttpSrc(e),this.retryCount=0,this.data.retrySrc&&this.setData({retrySrc:""})}},imageStyle:{type:String,value:""},mode:{type:String,value:"aspectFit"},lazyLoad:{type:Boolean,value:!0},venusParams:{type:Object,value:{}},preview:{type:Boolean,value:!1},placeholder:{type:String,value:"https://p0.meituan.net/thypharmacist/e362890f05042eb3e72b02e55b73f7093293.png"},showMenuByLongpress:{type:Boolean,value:!1},canRetry:{type:Boolean,value:!0}},data:{pixelRatio:t.default.pixelRatio,screenWidth:t.default.screenWidth,retrySrc:"",isWx:"wx.mt".includes("wx.")},lifetimes:{attached:function(){this.retryCount=0;var e=getCurrentPages();this.currentPage=e[e.length-1]}},methods:{onImageClick:function(e){var t;if(this.triggerEvent("imageClick",e),this.properties.preview){var a=(null===(t=e.target.dataset)||void 0===t?void 0:t.url)||this.properties.src;a?o.previewMedia({current:0,sources:[{url:a,type:"image"}],fail:function(e){(0,r.reportWarn)({type:i.ImageReportType.PreviewError,content:{url:a,detail:e.detail||e}})}}):o.showToast({title:"出错啦！请稍后重试～",icon:"none"})}},onLoadError:function(e){var t;(0,r.reportWarn)({type:this.retryCount>0?i.ImageReportType.RetryFailError:i.ImageReportType.LoadError,content:{url:this.properties.src,retryUrl:this.data.retrySrc||"",retryCount:this.retryCount||0,detail:e.detail||e}}),null!==(t=e.detail)&&void 0!==t&&t.errMsg&&s.includes(e.detail.errMsg)||this.alreadyLoadError||(this.properties.canRetry?this.retryLoad(e):this.triggerImageLoadError(e))},triggerImageLoadError:function(e){this.triggerEvent("imageLoadError",e),this.alreadyLoadError=!0},onLoadSuccess:function(e){this.retryCount>0&&(0,r.reportWarn)({type:i.ImageReportType.RetrySuccess,content:{url:this.properties.src,retryUrl:this.data.retrySrc,retryCount:this.retryCount}}),this.triggerEvent("imageLoaded",e)},reportHttpSrc:function(e){var t;this.isHttpUrl(e)&&(0,r.reportInfo)({type:i.ImageReportType.HttpError,content:{url:e,page_name:null===(t=this.currentPage)||void 0===t?void 0:t.is}})},isHttpUrl:function(e){return e&&!e.startsWith("https")&&e.startsWith("http")},formatWxImageUrl:function(e){var r=e;return this.data.isWx&&this.isHttpUrl(e)&&(r=e.replace(/http/,"https")),r},retryLoad:function(e){var r,t=this,i=null===(r=(0,a.generateRetryUrls)(this.properties.src))||void 0===r?void 0:r.map((function(e){return t.formatWxImageUrl(e)})),o=[this.formatWxImageUrl(this.properties.src)].concat(i);this.data.isWx&&(o=o.concat([this.formatWxImageUrl(this.properties.placeholder)])),this.retryCount>o.length-1?this.triggerImageLoadError(e):(this.setData({retrySrc:o[this.retryCount]}),this.retryCount++)}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.js'});require("sub_medicine_pages/medicine/msc-components/component/image-view-v2/index.js");