$gwx18_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_21 || [];
function gz$gwx18_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'dj_shop'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'shopList']],[3,'length']],[1,0]],[[6],[[7],[3,'shopList']],[1,0]]],[[2,'>'],[[6],[[6],[[7],[3,'shopList']],[1,0]],[3,'length']],[1,0]]])
Z([3,'shopListArr'])
Z([[7],[3,'shopList']])
Z([[7],[3,'shopListArr']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'gotoMendianPage'])
Z([3,'dj_shop_item'])
Z([[6],[[7],[3,'item']],[3,'storeId']])
Z([[6],[[7],[3,'item']],[3,'venderId']])
Z([[6],[[7],[3,'item']],[3,'deliveryTime']])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'outShopList']],[3,'length']],[1,0]],[[6],[[7],[3,'outShopList']],[[2,'-'],[[6],[[7],[3,'outShopList']],[3,'length']],[1,1]]]],[[2,'>'],[[6],[[6],[[7],[3,'outShopList']],[[2,'-'],[[6],[[7],[3,'outShopList']],[3,'length']],[1,1]]],[3,'length']],[1,0]]])
Z(z[12])
Z([[7],[3,'adid']])
Z([[7],[3,'areaid']])
Z([3,'onCloseAddressLayer'])
Z([3,'onSwitchAddress'])
Z([[7],[3,'latitude']])
Z([[7],[3,'longitude']])
Z([[7],[3,'mode']])
Z([[7],[3,'showAddressLayerFlag']])
Z([3,'true'])
Z([3,'ztY2yT7xODa3FbXcY8emngTZIzEfI8HVxM4hVSgg7R/6ikprMmrVtZxY784z/0LoOvfdUZx5yx6GpEigjlj0w2SD9syzXIIfbPJtURkWoqg\x3d'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_21=true;
var x=['./pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_21_1()
var x7F=_v()
_(r,x7F)
if(_oz(z,0,e,s,gg)){x7F.wxVkey=1
var o8F=_n('view')
var hAG=_n('view')
_rz(z,hAG,'class',1,e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,2,e,s,gg)){oBG.wxVkey=1
var cCG=_v()
_(oBG,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_v()
_(tGG,bIG)
var oJG=function(oLG,xKG,fMG,gg){
var hOG=_mz(z,'view',['bindtap',7,'class',1,'data-store-id',2,'data-venderId',3],[],oLG,xKG,gg)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,11,oLG,xKG,gg)){oPG.wxVkey=1
}
oPG.wxXCkey=1
_(fMG,hOG)
return fMG
}
bIG.wxXCkey=2
_2z(z,5,oJG,aFG,lEG,gg,bIG,'item','index','{{item.id}}')
return tGG
}
cCG.wxXCkey=2
_2z(z,4,oDG,e,s,gg,cCG,'shopListArr','index','')
}
else{oBG.wxVkey=2
}
oBG.wxXCkey=1
_(o8F,hAG)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,12,e,s,gg)){f9F.wxVkey=1
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,13,e,s,gg)){c0F.wxVkey=1
}
f9F.wxXCkey=1
c0F.wxXCkey=1
_(x7F,o8F)
}
var cQG=_mz(z,'AddressLayer',['loadAddressList',-1,'adid',14,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'latitude',4,'longitude',5,'mode',6,'showAddressLayerFlag',7,'showOverseaTabBar',8,'token',9],[],e,s,gg)
_(r,cQG)
x7F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'] = [$gwx18_XC_21, './pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'];else __wxAppCode__['pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'] = $gwx18_XC_21( './pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml' );
	;__wxRoute = "pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js";define("pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var o=function(){function e(e,t){var o=[],a=!0,i=!1,s=void 0;try{for(var d,r=e[Symbol.iterator]();!(a=(d=r.next()).done)&&(o.push(d.value),!t||o.length!==t);a=!0);}catch(e){i=!0,s=e}finally{try{!a&&r.return&&r.return()}finally{if(i)throw s}}return o}return function(t,o){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,o);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),a=require("../../../bases/page.js"),i=e(require("../../../common/user_info")),s=require("../../../common/location_daojia"),d=e(require("./model")),r=e(require("../../../common/fe_report/usability.js")),n=require("../../../common/utils.js"),u=require("./utils.js");new a.JDPage({data:{loading:!0,addressName:"北京朝阳区三环到四环之间",showAddressLayerFlag:!1,shopList:[],outShopList:[],longitude:116.468369,latitude:40.003948,areaid:"1_72_2819_0",adid:0},customData:{venderId:0,batchId:0,couponKind:0,useDimension:0,nowPage:1,isLoadShopList:!1,lock:!1},onShow:function(){var e=wx.getLaunchOptionsSync?wx.getLaunchOptionsSync():{},t=e.path,o=void 0===t?"pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist":t,a=e.query,i=void 0===a?{}:a;u.logUtilIns.pv({pageId:"W_jdgwxcx_CouponPurchase",pname:o,pparam:(0,n.querystr)(i)})},onLoad:function(e){var t=e.venderId,o=void 0===t?0:t,a=e.batchId,i=void 0===a?0:a,s=e.couponKind,d=void 0===s?0:s,r=e.useDimension,n=void 0===r?0:r;this.customData={venderId:o,batchId:i,couponKind:d,useDimension:n},this.initAddress()},onSwitchAddress:function(e){var o=this;console.log("Switch",e.detail);var a=e.detail,i=a.addressName,r=void 0===i?"":i,n=a.areaName,c=void 0===n?"":n,h=a.latitude,p=void 0===h?0:h,l=a.longitude,g=void 0===l?0:l,v=a.areaId,m=void 0===v?0:v,I=a.addressId,L=void 0===I?0:I;if(r||c){var f=c.replace(/_/g,"");this.setData({addressName:r||f})}if(Object.assign(this.customData,{nowPage:1,isLoadShopList:!1}),(0,s.setLocation)({latitude:p,longitude:g,addressId:L,addressName:r,areaId:m,areaName:c}),p&&g){var _=this.customData,S=_.venderId,D=_.batchId,w=_.couponKind,y=_.nowPage;d.shopList({page:y,pageSize:10,venderId:S,batchId:D,longitude:g,latitude:p,couponKind:w},{area:m}).then(function(e){if(0==e.code){var a,i=e.shopList,s=void 0===i?[]:i,d=e.outShopList;e.count>10&&(o.customData.isLoadShopList=!0),o.setData((a={},t(a,"shopList[0]",s),t(a,"outShopList[0]",d),a)),u.logUtilIns.exposure({eid:"W_jdgwxcx_CouponPurchase_StoreExpo",eparam:{shopList:s.map(function(e){return{venderId:e.venderId,storeId:e.storeId}}),batchId:D}})}else o.setData({shopList:[],outShopList:[]})}).catch(function(){o.setData({shopList:[],outShopList:[]})})}else this.setData({shopList:[],outShopList:[]})},onCloseAddressLayer:function(e){console.log(e.detail),this.setData({showAddressLayerFlag:!1})},initAddress:function(){var e=this;(0,s.getLocation)({slientAuth:!0}).then(function(e){throw console.log(e),e}).catch(function(a){console.log(a);var r=a||{},n=r.addressName,c=void 0===n?"":n,h=r.areaId,p=void 0===h?"":h,l=r.addressId,g=void 0===l?0:l,v=r.longitude,m=void 0===v?0:v,I=r.latitude,L=void 0===I?0:I,f=r.areaName,_=void 0===f?"":f;if(!m&&!c&&!_){var S=i.getAddress();c=S.addressName||"",p=S.areaId||"1_72_2819_0",g=S.addressId||0;var D=S.coordinate||"";_=S.areaName||"北京_ 朝阳区_三环到四环之间_";var w=D.split(","),y=o(w,2),b=y[0];m=void 0===b?0:b;var x=y[1];L=void 0===x?0:x;var j=_.replace(/_/g,"");c=c||j,(0,s.setLocation)({latitude:L,longitude:m,addressId:g,addressName:c,areaId:p,areaName:_})}var A=e.customData,P=A.venderId,N=A.batchId,K=A.couponKind;d.shopList({page:1,pageSize:10,venderId:P,batchId:N,longitude:m,latitude:L,couponKind:K},{area:p}).then(function(o){if(e.setData({loading:!1}),o&&0==o.code){var a,i=o.shopList,s=void 0===i?[]:i,d=o.outShopList;o.count>10&&(e.customData.isLoadShopList=!0),e.setData((a={},t(a,"shopList[0]",s),t(a,"outShopList[0]",d),a)),u.logUtilIns.exposure({eid:"W_jdgwxcx_CouponPurchase_StoreExpo",eparam:{shopList:s.map(function(e){return{venderId:e.venderId,storeId:e.storeId}}),batchId:N}})}}),Object.assign(e.customData,{nowPage:1,isLoadShopList:!1}),e.setData({addressName:c,mode:2,showAddressLayerFlag:!1,adid:g,areaid:p,longitude:+m,latitude:+L})})},loadShoplist:function(){var e=this,o=this.customData,a=o.venderId,i=o.batchId,s=o.couponKind,r=o.isLoadShopList,n=o.lock,c=o.nowPage;if(r&&!n){var h=this.data,p=h.longitude,l=void 0===p?0:p,g=h.latitude,v=void 0===g?0:g,m=h.areaid,I=c+1;this.customData.lock=!0,d.shopList({page:I,pageSize:10,venderId:a,batchId:i,longitude:l,latitude:v,couponKind:s},{area:m}).then(function(o){if(e.customData.lock=!1,0==o.code){var a=o.shopList,s=void 0===a?[]:a,d=o.outShopList;o.count<=10*I&&(e.customData.isLoadShopList=!1),e.customData.nowPage+=1,s&&s.length>0&&e.setData(t({},"shopList["+(I-1)+"]",s)),d&&d.length>0&&e.setData(t({},"outShopList["+(I-1)+"]",d)),u.logUtilIns.exposure({eid:"W_jdgwxcx_CouponPurchase_StoreExpo",eparam:{shopList:s.map(function(e){return{venderId:e.venderId,storeId:e.storeId}}),batchId:i}})}}).catch(function(){e.customData.lock=!1})}},toggleShowAddressLayerFlag:function(){this.setData({showAddressLayerFlag:!this.data.showAddressLayerFlag}),u.logUtilIns.click({eid:"W_jdgwxcx_CouponPurchase_ModifyAddress"})},gotoMendianPage:function(e){var t=e.currentTarget.dataset,o=t.venderid,a=t.storeId,i=this.customData,s=i.batchId,d=i.useDimension,n=i.couponKind,c=d&&Array.from(d).reverse(),h=c&&c[12]&&"A"==c[12];3!=n&&1!=n||!h?this.$goto("/pages/mendianStore/pages/index/index",{venderId:o,storeId:a}):this.$goto("/pages/mendianStore/pages/mergeOrder/mergeOrder",{venderId:o,storeId:a,promotionId:s,promotionType:2});try{o&&0!=o&&-1!=o||r.umpBiz({result:1,message:"storeId: "+a+";batchId: "+s,operation:"21",source:0,bizid:"1359"},9)}catch(e){console.error(e)}u.logUtilIns.click({eid:"W_jdgwxcx_CouponPurchase_Store",eparam:{venderId:o,storeId:a}})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js'});require("pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js");