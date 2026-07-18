$gwx2_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_55 || [];
function gz$gwx2_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_55=true;
var x=['./activity-package/welfare/components/auto-good/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_55_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-good/index.wxml'] = [$gwx2_XC_55, './activity-package/welfare/components/auto-good/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-good/index.wxml'] = $gwx2_XC_55( './activity-package/welfare/components/auto-good/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-good/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-good/index.js";define("activity-package/welfare/components/auto-good/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},c=require("../../../utils/helper.js");Component({properties:{showTimer:{type:Boolean,value:!1},itemdata:{type:Object,value:{}}},data:{},pageLifetimes:{show:function(){this.__backReload&&((0,c.getUserInfo)(),this.__backReload=!1)}},methods:{toGoodsDetail:(0,n.default)(function(){var e=a(r().mark((function e(t){var a,n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_page_hl_module_click"),(0,c.isLogin)()){e.next=7;break}return this.__backReload=!0,a=getCurrentPages(),a[a.length-1].callLoginPopupClick(),e.abrupt("return");case 7:n=t.currentTarget.dataset.item,wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(n.exchangeId,"&productId=").concat(n.productId)});case 9:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),exchangeClick:(0,n.default)(a(r().mark((function e(){var a,n,i,o,u;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:7}),(0,c.isLogin)()){e.next=6;break}return a=getCurrentPages(),a[a.length-1].callLoginPopupClick(),e.abrupt("return");case 6:if(n=this.data.itemdata,i=n.exchangeId,o=n.productId,u=n.product,!(n.product.productType>1)){e.next=10;break}return wx.navigateTo({url:"/activity-package/welfare/goods/index?productId=".concat(o,"&exchangeId=").concat(i)}),e.abrupt("return");case 10:this.triggerEvent("exchange",t({exchangeId:i},u));case 11:case"end":return e.stop()}}),e,this)}))),300)}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-good/index.js'});require("activity-package/welfare/components/auto-good/index.js");