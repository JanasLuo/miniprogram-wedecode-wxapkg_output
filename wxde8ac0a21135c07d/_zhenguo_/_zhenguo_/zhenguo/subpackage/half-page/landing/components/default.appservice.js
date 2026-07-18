$gwx29_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_78 || [];
function gz$gwx29_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reloadPage'])
Z([[7],[3,'error']])
Z([[7],[3,'isLoadingFinished']])
Z([[2,'!'],[[7],[3,'isLoadingFinished']]])
Z([3,'pulldown'])
Z([3,'default-container'])
Z([3,'default-cover'])
Z([[7],[3,'coverImage']])
Z([3,'default-logo'])
Z([[7],[3,'logoImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_78=true;
var x=['./zhenguo/subpackage/half-page/landing/components/default.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_78_1()
var oDV=_mz(z,'loader',['bindretry',0,'error',1,'filled',1,'loading',2,'loadingAnimation',3],[],e,s,gg)
var fEV=_n('view')
_rz(z,fEV,'class',5,e,s,gg)
var cFV=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(fEV,cFV)
var hGV=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(fEV,hGV)
_(oDV,fEV)
_(r,oDV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/subpackage/half-page/landing/components/default.wxml'] = [$gwx29_XC_78, './zhenguo/subpackage/half-page/landing/components/default.wxml'];else __wxAppCode__['zhenguo/subpackage/half-page/landing/components/default.wxml'] = $gwx29_XC_78( './zhenguo/subpackage/half-page/landing/components/default.wxml' );
	;__wxRoute = "zhenguo/subpackage/half-page/landing/components/default";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/subpackage/half-page/landing/components/default.js";define("zhenguo/subpackage/half-page/landing/components/default.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../npm/core/mt-img.js"),a=(e=require("../../../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e},r=require("../../../../core/auth"),p=require("../helpers"),n=require("../../../../npm/consts/run-env.js");var i=(0,a.default)();Component({properties:{params:{type:Object,observer:function(e){this.prepareAndFetchData(e)}},needLogin:{type:Boolean,value:!1},pageCase:String},data:{isLoadingFinished:!1,error:null,coverImage:(0,t.meituanImageUrl)("https://p0.meituan.net/travelcube/db180f9e43601eec0cd8ea2d6c48a011171802.png",{w:600,h:600,e:1,c:1,Q:80}),logoImage:(0,t.meituanImageUrl)("https://p0.meituan.net/travelcube/0879db7dea375c9fa0c3fb160d887c774013.png",{w:240,h:52,e:1,c:1,Q:80})},methods:{reloadPage:function(){this.prepareAndFetchData(null)},prepareAndFetchData:function(e){var t=this;if(!this.properties.needLogin)return this.setData({isLoadingFinished:!0,error:null}),void setTimeout((function(){t._hasAutoJump||((!(0,p.isProductLanding)(p.LANDING_PAGE_MAP.PRODUCT,t.properties.params)||!n.isSubpackageMt||null!=e&&e.showHalfPage)&&t.bindClickButton(),t._hasAutoJump=!0)}),1e3);if(!this.isLoging){var a=e||this.properties.params||{};this.setData({jumpQuery:a,error:null}),this.isLoging=!0,this.prepareFetch().then((function(){t.isLoging=!1,t.setData({isLoadingFinished:!0,error:null}),t.bindClickButton()})).catch((function(e){return t.isLoging=!1,t.setData({error:{message:"登录失败，请点击重试按钮进行登录"}}),Promise.reject(e)}))}},prepareFetch:function(){return i&&i.globalData&&(i.globalData.token||i.globalData.userInfo&&i.globalData.userInfo.token)?Promise.resolve():(0,r.login)()},bindClickButton:function(){var e=this.properties.params||{};console.log("final params",e),e.minsuMpUrl?this.jumpToMinsuUrl(e):this.jumpToTargetPage(e)},jumpToMinsuUrl:function(e){var t=decodeURIComponent(e.minsuMpUrl),a=e.phx_wake_up_type||e.t||(0,p.getWakeupEntry)(),r=e.phx_wake_up_source||e.s||"share__default";(i.stats.moduleClick("b_airbnb_q9o9ewa4_mc",{custom:{page_type:3,page_name:"minsu-url",phx_wake_up_type:a,phx_wake_up_source:r}}),/[\?\&]\bphx_wake_up_type\b/.test(t))||(t=t+(/\?/.test(t)?"&":"?")+"phx_wake_up_type="+a);/[\?\&]\bphx_wake_up_source\b/.test(t)||(t=t+(/\?/.test(t)?"&":"?")+"phx_wake_up_source="+r);(0,p.openMinsuMiniprogram)(t)},jumpToTargetPage:function(e){var t=(0,p.getPageConfigFromPageCase)(this.properties.pageCase,!0);i.stats.moduleClick("b_airbnb_q9o9ewa4_mc",{custom:{host_id:e.productId,page_type:3,page_name:t.pageName,phx_wake_up_type:e.phx_wake_up_type||e.t||(0,p.getWakeupEntry)(),phx_wake_up_source:e.phx_wake_up_source||e.s||"share__default"}}),(0,p.openMinsuMiniprogram)(i.phxNavigator.getUrl(t.pageName,e,e))}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/subpackage/half-page/landing/components/default.js'});require("zhenguo/subpackage/half-page/landing/components/default.js");