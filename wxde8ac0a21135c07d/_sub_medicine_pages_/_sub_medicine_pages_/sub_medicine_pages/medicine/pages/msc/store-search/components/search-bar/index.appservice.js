$gwx63_XC_170=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_170 || [];
function gz$gwx63_XC_170_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_170_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_170_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_170_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-bar-content'])
Z([3,'clickBackBtn'])
Z([3,'back-button'])
Z([3,'https://p1.meituan.net/thypharmacist/c5c70c9e88b0ce53db23ab03b218aeb71398.png'])
Z([3,'search-input-container'])
Z([3,'search-icon'])
Z([3,'https://p1.meituan.net/thypharmacist/489e1b44c82f8b51fbb5496d0f92155e2720.png'])
Z([[7],[3,'showSearchClearBtn']])
Z([3,'onHandleClickClearIcon'])
Z([3,'search-input-clear-container'])
Z([3,'search-input-clear-icon'])
Z([3,'https://p1.meituan.net/thypharmacist/f0e1723353a5416cae9b664cda5540ee530.png'])
Z([[2,'&&'],[[7],[3,'showImEntranceNav']],[[2,'!'],[[7],[3,'isGuidePage']]]])
Z([[2,'||'],[[2,'!'],[[7],[3,'showImEntranceNav']]],[[7],[3,'isGuidePage']]])
Z(z[12])
Z([[7],[3,'clickImButton']])
Z([[7],[3,'viewImButton']])
Z([3,'onContactMerchantClick'])
Z([3,'search-poi-im-container'])
Z([3,'search-poi-im-container-image'])
Z([[6],[[7],[3,'contactMerchantInfo']],[3,'contact_merchant_icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_170_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_170_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_170=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_170=true;
var x=['./sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_170_1()
var lY2B=_n('view')
_rz(z,lY2B,'class',0,e,s,gg)
var e22B=_mz(z,'image',['catchtap',1,'class',1,'src',2],[],e,s,gg)
_(lY2B,e22B)
var b32B=_n('view')
_rz(z,b32B,'class',4,e,s,gg)
var o62B=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(b32B,o62B)
var o42B=_v()
_(b32B,o42B)
if(_oz(z,7,e,s,gg)){o42B.wxVkey=1
var f72B=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var c82B=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(f72B,c82B)
_(o42B,f72B)
}
var x52B=_v()
_(b32B,x52B)
if(_oz(z,12,e,s,gg)){x52B.wxVkey=1
}
o42B.wxXCkey=1
o42B.wxXCkey=3
x52B.wxXCkey=1
_(lY2B,b32B)
var aZ2B=_v()
_(lY2B,aZ2B)
if(_oz(z,13,e,s,gg)){aZ2B.wxVkey=1
}
var t12B=_v()
_(lY2B,t12B)
if(_oz(z,14,e,s,gg)){t12B.wxVkey=1
var h92B=_mz(z,'lx-event',['click',15,'view',1],[],e,s,gg)
var o02B=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var cA3B=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(o02B,cA3B)
_(h92B,o02B)
_(t12B,h92B)
}
aZ2B.wxXCkey=1
t12B.wxXCkey=1
t12B.wxXCkey=3
_(r,lY2B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_170";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_170();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.wxml'] = [$gwx63_XC_170, './sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.wxml'] = $gwx63_XC_170( './sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.js";define("sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../../../../base/get-official-poi-id.js")),i=t(require("../../../../../base/commonComponent-require.js")),n=t(require("../../../../../msc-components/biz-component/cart/cart-ui/component/contact-merchant/contact-merchant.js")),o=require("../../../../../msc-components/biz-component/cart/cart-manager/index.js"),a=require("../../../../../msc-components/biz-component/cart/cart-manager/constant/page-cache-key.js"),u=require("../../../../../msc-components/biz-component/cart/cart-ui/constant/bussiness-constants.js"),s=require("../../../../../msc-components/biz-component/cart/cart-ui/constant/judasConstants.js"),r=require("../../utils/judas-constants.js"),l=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0});Component({behaviors:[i.default,n.default],properties:{placeHolderText:{type:String,value:""},poiInfo:{type:Object,value:{},observer:function(t){var e={};if(null!=t&&t.topPoiImInfo){var i,n,s=o.Model.getCartPageCacheData(a.imSmartScheme),r=null==t||null===(i=t.topPoiImInfo)||void 0===i?void 0:i.poi_im_entrance_status;n=r===u.POI_IM_ENTRANCESTATUS.POI_IM_STATUS_NOT_OPEN||r===u.POI_IM_ENTRANCESTATUS.POI_IM_STATUS_GRAY?"https://p0.meituan.net/travelcube/3fb67710440f9dd2f2b381de7815fc7c2467.png":r===u.POI_IM_ENTRANCESTATUS.POI_IM_STATUS_SHOW_BUSY?"https://p0.meituan.net/travelcube/86147790ec2f33800c90128e8fb247452821.png":"https://p0.meituan.net/travelcube/090a3c7bcaf070942e255101b0c4826b860.png",e={poiId:null==t?void 0:t.id,poiIdStr:null==t?void 0:t.poi_id_str,bottomPoiImInfo:null==t?void 0:t.topPoiImInfo,phoneList:null==t?void 0:t.phone_list,pageSource:u.PAGE_SOURCE.STORE_SEARCH,contact_merchant_icon:n,spuId:"0",im_smart_schema:s,cartType:null==t?void 0:t.cart_type}}this.setData({showImEntranceNav:null==t?void 0:t.showImEntranceNav,contactMerchantInfo:e,viewImButton:this.lxViewImButton(),clickImButton:this.lxClickImButton()})}},autoSearchKeyWord:{type:String,value:"",observer:function(t){t?this.setData({focus:!1,inputValue:t,isGuidePage:!1}):this.setData({inputValue:t||"",isGuidePage:!0})}},isPageError:{type:Boolean,value:!1,observer:function(t){t&&this.setData({focus:!1})}}},data:{focus:!0,isGuidePage:!1,inputValue:"",showSearchClearBtn:!1,showImEntranceNav:!1,contactMerchantInfo:{},viewImButton:{},clickImButton:{}},observers:{inputValue:function(t){(t||"").length>0||this.triggerEvent("searchInputWordChange",{keyword:this.data.inputValue},{bubbles:!0,composed:!0})}},lifetimes:{detached:function(){this.clearBtnTimer&&clearTimeout(this.clearBtnTimer)}},methods:{clickBackBtn:function(){this.lxClick(r.JUDAS_BID.STORE_SEARCH_PAGE_BACK_BTN_CLICK,this.getCommonLab()),l.navigateBack({fail:function(){}})},onSearchInputChange:function(t){t.detail.value!==this.data.inputValue&&this.setData({inputValue:t.detail.value||"",showSearchClearBtn:(t.detail.value||"").length>0})},onSearchInputFocus:function(){this.setData({showSearchClearBtn:(this.data.inputValue||"").length>0})},onSearchInputBlur:function(){var t=this;this.clearBtnTimer=setTimeout((function(){t.setData({showSearchClearBtn:!1})}),100)},onClickSearchBtn:function(){(this.data.inputValue||"").length<=0||(this.lxClick(r.JUDAS_BID.STORE_SEARCH_PAGE_SEARCH_BTN_CLICK,this.getCommonLab()),this.triggerEvent("searchInputWordChange",{keyword:this.data.inputValue},{bubbles:!0,composed:!0}))},onSearchInputConfirm:function(){this.onClickSearchBtn()},onHandleClickClearIcon:function(){this.data.inputValue&&this.setData({focus:!0,inputValue:"",showSearchClearBtn:!1})},getCommonLab:function(){var t,i;return{poi_id:(0,e.default)(null===(t=this.properties.poiInfo)||void 0===t?void 0:t.id,null===(i=this.properties.poiInfo)||void 0===i?void 0:i.poi_id_str),label_word:this.data.inputValue}},getStids:function(){var t,e,i=null===(t=o.Model.getShoppingCartInfo())||void 0===t||null===(e=t.api_response_extra_info)||void 0===e?void 0:e.api_stids;return i||""},getImButtonNotB2CLab:function(){var t,i=this.data.poiInfo,n=this.getStids(),o=(0,e.default)(null==i?void 0:i.id,null==i?void 0:i.poi_id_str),a=null==i?void 0:i.topPoiImInfo;try{var s;t=(null===(s=JSON.parse(a.poi_im_extension))||void 0===s?void 0:s.contact_merchant_tip)||""}catch(e){t=""}return{poi_id:o,stid:n,spu_id:"-999",status:(null==a?void 0:a.poi_im_entrance_status)||u.POI_IM_ENTRANCESTATUS.POI_IM_STATUS_NOT_OPEN,poi_status:null==i?void 0:i.status,tip:t}},lxViewImButton:function(){var t=this.data.poiInfo,i=(0,e.default)(null==t?void 0:t.id,null==t?void 0:t.poi_id_str),n=null==t?void 0:t.cart_type,o=null==t?void 0:t.topPoiImInfo,a=null==o?void 0:o.selfsell;return n!==u.CART_TYPE.B2C?{bid:s.SHOP_CART_CONSTANTS.SHOP_CART_IM_VIEW,lab:this.getImButtonNotB2CLab()}:a?{bid:s.SHOP_CART_CONSTANTS.SHOPCART_B2C_SELF_POI_IM_VIEW_BID,lab:{poi_id:i,spu_id:"-999"}}:{}},lxClickImButton:function(){var t=this.data.poiInfo,i=this.getStids(),n=(0,e.default)(null==t?void 0:t.id,null==t?void 0:t.poi_id_str),o=null==t?void 0:t.cart_type,a=null==t?void 0:t.topPoiImInfo,r=null==a?void 0:a.selfsell;return o!==u.CART_TYPE.B2C?{bid:s.SHOP_CART_CONSTANTS.SHOP_CART_IM_CLICK,lab:this.getImButtonNotB2CLab()}:r?{bid:s.SHOP_CART_CONSTANTS.SHOPCART_B2C_SELF_POI_IM_CLICK_BID,lab:{poi_id:n,spu_id:"-999"}}:{bid:s.SHOP_CART_CONSTANTS.SHOPCART_B2C_POI_IM_CLICK_BID,lab:{poi_id:n,spu_id:"-999",stid:i}}}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.js'});require("sub_medicine_pages/medicine/pages/msc/store-search/components/search-bar/index.js");