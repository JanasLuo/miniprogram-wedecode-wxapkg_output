$gwx29_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_59 || [];
function gz$gwx29_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'licenseType']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_59=true;
var x=['./zhenguo/pages/product/com/host-license.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_59_1()
var o8M=_v()
_(r,o8M)
if(_oz(z,0,e,s,gg)){o8M.wxVkey=1
}
o8M.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/host-license.wxml'] = [$gwx29_XC_59, './zhenguo/pages/product/com/host-license.wxml'];else __wxAppCode__['zhenguo/pages/product/com/host-license.wxml'] = $gwx29_XC_59( './zhenguo/pages/product/com/host-license.wxml' );
	;__wxRoute = "zhenguo/pages/product/com/host-license";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/product/com/host-license.js";define("zhenguo/pages/product/com/host-license.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,s=require("../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,t=require("../../../npm/@mtfe/weapp-privacy-api/index.js").default,i=(e=require("../../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e},n=require("../../../npm/apis/product.js"),r=require("../../../core/auth");var o=(0,i.default)();s({properties:{productId:{type:Number,observer:function(e){this.propsObserver(e,null)}},licenseType:{type:Number,observer:function(e){this.propsObserver(null,e)}},businessLicenseCategories:Array},methods:{propsObserver:function(e,s){var t=e||this.properties.productId,i=s||this.properties.licenseType;t&&i&&o.stats.moduleView("b_airbnb_wyyod5xz_mv",{goods_id:t},{cid:"c_8cadkm1e"})},handleCheckLicense:function(){var e=this.properties.licenseType;1===e?this.showLicense():2===e?this.showProtocol():o.reportError("[P0]-详情证照 licenseType 异常",{level:"warn",msg:JSON.stringify(this.properties||"empty")}),o.stats.moduleClick("b_airbnb_wyyod5xz_mc",{goods_id:this.properties.productId})},showLicense:function(){var e=this.properties.businessLicenseCategories;if(e.length>1)this.showManyLicense(e);else if(1===e.length){var s=e[0]||{};this.handleLicenseImages(s.businessLicenseCategory)}else o.reportError("[P0]-详情页展示证照弹窗异常",{level:"warn",msg:JSON.stringify(this.properties||"empty")})},showManyLicense:function(e){var s=this;t.showActionSheet({itemList:e.map((function(e){return e.categoryDesc})),itemColor:"#333333",success:function(t){var i=t.tapIndex,n=e[i]&&e[i].businessLicenseCategory;s.handleLicenseImages(n),o.stats.moduleClick("b_airbnb_nu7vfdpb_mc",{goods_id:s.properties.productId,custom:{qualification_type:n}})},fail:function(e){e&&/fail cancel/.test(e.errMsg)||o.reportError("[P1]-showActionSheet 弹窗失败",{level:"warn",msg:JSON.stringify(e||"empty")})}})},handleLicenseImages:function(e){var s=this;o.globalData&&o.globalData.userInfo&&o.globalData.userInfo.token||o.globalData.token?this.queryLicenseImages(e):(0,r.login)().then((function(){s.queryLicenseImages(e)}),(function(e){t.showToast({title:e&&e.message||"请求失败",icon:"none"})})),null==e&&o.reportError("[P0]-licenseCategory为空",{level:"warn",msg:JSON.stringify(this.properties||"empty")})},queryLicenseImages:function(e){var s=this.properties.productId;t.showLoading({title:"正在加载..."}),(0,n.queryBusinessLicense)(s,e).then((function(e){t.hideLoading(),t.previewImage({_mt:{sceneToken:"dd-7a9fb260eb471b62"},urls:e})})).catch((function(e){t.hideLoading(),t.showToast({title:e.message,icon:"none"})}))},showProtocol:function(){t.previewImage({_mt:{sceneToken:"dd-7a9fb260eb471b62"},urls:["https://p0.meituan.net/travelcube/3384217a757c565186da45b40f0b3b3d658358.png"]})}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/product/com/host-license.js'});require("zhenguo/pages/product/com/host-license.js");