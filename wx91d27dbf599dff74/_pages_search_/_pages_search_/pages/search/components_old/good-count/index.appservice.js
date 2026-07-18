$gwx29_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_35 || [];
function gz$gwx29_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'good-count_bottom'])
Z([[2,'&&'],[[7],[3,'isPlus']],[[7],[3,'showDisclaimerPopup']]])
Z([[2,'&&'],[[7],[3,'newDescription']],[[2,'>'],[[6],[[7],[3,'newDescription']],[3,'length']],[1,0]]])
Z([[7],[3,'isPlus']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_35=true;
var x=['./pages/search/components_old/good-count/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_35_1()
var t9N=_n('view')
_rz(z,t9N,'class',0,e,s,gg)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,1,e,s,gg)){e0N.wxVkey=1
}
var bAO=_v()
_(t9N,bAO)
if(_oz(z,2,e,s,gg)){bAO.wxVkey=1
var oBO=_v()
_(bAO,oBO)
if(_oz(z,3,e,s,gg)){oBO.wxVkey=1
}
oBO.wxXCkey=1
}
e0N.wxXCkey=1
bAO.wxXCkey=1
_(r,t9N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/good-count/index.wxml'] = [$gwx29_XC_35, './pages/search/components_old/good-count/index.wxml'];else __wxAppCode__['pages/search/components_old/good-count/index.wxml'] = $gwx29_XC_35( './pages/search/components_old/good-count/index.wxml' );
	;__wxRoute = "pages/search/components_old/good-count/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/good-count/index.js";define("pages/search/components_old/good-count/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../path.js"),e=require("../../../../bases/component.js"),a=require("../../list/managers/report.manager"),i=require("../../constants/constant.js"),r=getApp();new e.JDComponent({properties:{PtagMap:{type:Object,value:{close:"CLICK_SC_COUNT_CLOSE",check:"CLICK_SC_COUNT_CHECKED",uncheck:"CLICK_SC_COUNT_UNCHECKED",fold:"CLICK_SC_COUNT_FOLD",unfold:"CLICK_SC_COUNT_UNFOLD",cart:"CLICK_SC_COUNT_CART",pay:"CLICK_SC_COUNT_PAY",apay:"CLICK_SC_COUNT_APAY",back:"CLICK_SC_COUNT_BACK",oversea:"CLICK_SC_COUNT_OVERSEA",normal:"CLICK_SC_COUNT_NORMAL"}},maidianMap:{type:Object,value:{cart:""}},pageId:{type:String,value:""},isPlusCoupon:{type:Boolean,value:!1,observer:"observeIsPlus"},batch:{type:String,value:""},from:{type:String,value:""},kind:{type:String,value:""},discountInfo:{type:Object,value:{quota:0,discount:0}},venderId:{type:String,value:""},isZhekou:{type:Boolean,value:!1},zhekouInfo:{type:Array,value:[]},isInitCart:{type:Object,value:{status:!1,exec:!1},observer:"observerIsInitCart"},usable:{type:Boolean,value:!0}},data:{unfold:!1,factPrice:"￥0",isFirstLoad:!0,description:[],newDescription:"",showDisclaimerPopup:!1,isPlus:!1},ready:function(){},attached:function(){r.event.on("updateCouponCartNum",this.initCart.bind(this)),this._count=1},detached:function(){r.event.off("updateCouponCartNum")},pageLifetimes:{show:function(){this.observerIsInitCart(this.data.isInitCart)},hide:function(){}},methods:{toggleDisclaimers:function(t){var e=t.currentTarget.dataset.type;this.setData({showDisclaimerPopup:e})},observeIsPlus:function(t,e){t!=e&&this.setData({isPlus:t})},observerIsInitCart:function(t,e){1==this._count&&this._count++,t.status&&t.exec&&this.getCartData()},showError:function(t){var e=t.errCode,a=t.errMsg;this.setData({_status:"error"}),this.toast.show({icon:this.toast.ICON.WARNING,content:void 0===e?"网络不佳，请稍后重试":a+"("+e+")"})},onUnfold:function(t){var e=t.currentTarget.dataset.type,i=this.data.unfold;this.setData({unfold:!i}),"close"==e?(0,a.reportClick)(this.data.PtagMap.close):i?(0,a.reportClick)(this.data.PtagMap.fold):(0,a.reportClick)(this.data.PtagMap.unfold)},getCartData:function(){this.initCart()},newCouponBar:function(t,e){if(t)return this.showError(t),void this._resetData();if(0==e.errId){var a=/<F([¥1-9]\d*(\.\d{1,2})?)F>\s*|<F(¥0(\.\d{1,2})?)F>\s*/,i=null,r="",o="",s=e.promotionTotalT;s&&(s.match(a)&&s.match(a).length>0&&(i=s.split(a))&&(r=i[i.length-1])&&(o=i[1]),this.setData({newDescription:r,factPrice:o}))}},initCart:function(){var e=this,a=this.data,i=a.venderId,r=a.batch,o=a.kind;t.searchCoupon.getCartData(r,i,o,function(t,a){e.newCouponBar(t,a)})},_resetData:function(){this.setData({factPrice:"￥0",newDescription:""})},gotoCart:function(){this.$goto("/pages/cart/cart/index",{sourceType:i.SOURCE_TYPE}),(0,a.reportClick)(this.data.PtagMap.cart),(0,a.reportClick)(this.data.maidianMap.cart,null,{pageId:this.data.pageId})}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/good-count/index.js'});require("pages/search/components_old/good-count/index.js");