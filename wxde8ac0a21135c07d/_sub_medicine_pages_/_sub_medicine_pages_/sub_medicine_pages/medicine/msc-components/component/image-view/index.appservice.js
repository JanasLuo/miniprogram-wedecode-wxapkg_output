$gwx63_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_80 || [];
function gz$gwx63_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoadError'])
Z([3,'onLoadSuccess'])
Z([3,'onImageClick'])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[7],[3,'placeholder']])
Z([[2,'?:'],[[7],[3,'imageFinalUrl']],[[7],[3,'imageFinalUrl']],[[12],[[7],[3,'formatWxImageUrl']],[[5],[[7],[3,'placeholder']]]]])
Z([[7],[3,'imageStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_80=true;
var x=['./sub_medicine_pages/medicine/msc-components/component/image-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_80_1()
var eJ7=_mz(z,'image',['webp',-1,'binderror',0,'bindload',1,'bindtap',1,'lazyLoad',2,'mode',3,'placeholder',4,'src',5,'style',6],[],e,s,gg)
_(r,eJ7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/image-view/index.wxml'] = [$gwx63_XC_80, './sub_medicine_pages/medicine/msc-components/component/image-view/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/image-view/index.wxml'] = $gwx63_XC_80( './sub_medicine_pages/medicine/msc-components/component/image-view/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/component/image-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/component/image-view/index.js";define("sub_medicine_pages/medicine/msc-components/component/image-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=e(require("../../../base/commonComponent-require.js")),r=require("../../../base/owl/owl-debounce-report.js"),a=require("./image-process.js"),i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),s=["Operation cancelled by user during sending the request","Operation cancelled by user during querying the cache"];Component({behaviors:[t.default],properties:{src:{type:String,value:"",observer:function(){this.setImageFinalUrl()}},imageStyle:{type:String,value:""},mode:{type:String,value:"aspectFit"},lazyLoad:{type:Boolean,value:!0},venusParams:{type:Object,value:{},observer:function(){this.setImageFinalUrl()}},preview:{type:Boolean,value:!1},placeholder:{type:String,value:"https://p0.meituan.net/thypharmacist/e362890f05042eb3e72b02e55b73f7093293.png"}},data:{imageFinalUrl:"",backupTimes:0},lifetimes:{attached:function(){}},methods:{setImageFinalUrl:function(){if(this.properties.src){var e=new a.ImageProcess(this.formatWxImageUrl(this.properties.src),this.properties.venusParams).getFinalImageUri();this.setData({imageFinalUrl:e})}},onImageClick:function(){if(this.properties.preview){var e=this.data.imageFinalUrl;e?i.previewMedia({current:0,sources:[{url:e,type:"image"}]}):i.showToast({title:"出错啦！请稍后重试～",icon:"none"})}},onLoadError:function(e){var t;null!==(t=e.detail)&&void 0!==t&&t.errMsg&&s.includes(e.detail.errMsg)||this.data.backupTimes>1||((0,r.reportWarn)({type:"load image error",content:{url:this.data.imageFinalUrl,detail:e.detail||e}}),this.setData({imageFinalUrl:0===this.data.backupTimes?this.formatWxImageUrl(this.properties.src):this.formatWxImageUrl(this.properties.placeholder)}),this.data.backupTimes=this.data.backupTimes+1)},onLoadSuccess:function(){},formatWxImageUrl:function(e){var t=e;return"wx.mt".includes("wx.")&&!e.startsWith("https")&&e.startsWith("http")&&(t=e.replace(/http/,"https")),t}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/component/image-view/index.js'});require("sub_medicine_pages/medicine/msc-components/component/image-view/index.js");