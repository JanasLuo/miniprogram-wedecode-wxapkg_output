$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'b_waimai_bykv3xua_mv'])
Z([[8],'poi_id',[[7],[3,'lxPoiId']]])
Z([3,'discount-detail-container'])
Z([[2,'>'],[[6],[[7],[3,'activityDetail']],[3,'originalBoxTotalPrice']],[1,0]])
Z([[6],[[7],[3,'activityDetail']],[3,'originalBoxTotalTitle']])
Z([3,'index'])
Z([3,'section'])
Z([[7],[3,'sectionDataT']])
Z(z[5])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'section']],[3,'key']],[1,1]],[[2,'>'],[[7],[3,'couponTotalAmount']],[1,0]]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'section']],[3,'key']],[1,0]],[[2,'>'],[[7],[3,'activityTotalAmount']],[1,0]]]])
Z([3,'mainContainer'])
Z([[2,'==='],[[6],[[7],[3,'section']],[3,'key']],[1,1]])
Z([3,'cellHeaderPriceContainer'])
Z([[2,'==='],[[6],[[7],[3,'section']],[3,'key']],[1,0]])
Z(z[11])
Z(z[5])
Z([3,'dataItem'])
Z([[6],[[7],[3,'section']],[3,'data']])
Z(z[5])
Z([3,'itemContainer'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'section']],[3,'sectionKey']],[1,'GOODS_DISCOUNT_ACTIVITY_CELL']],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'section']],[3,'sectionKey']],[1,'GOODS_COUPON_INFO_CELL']],[[2,'!=='],[[7],[3,'discountsRequestType']],[1,1]]]])
Z([[8],'dataActivityCell',[[7],[3,'dataItem']]])
Z([3,'activity-cellview'])
Z([3,'b_waimai_qwl6bjyg_mv'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getCellItemLxParam']],[[5],[[5],[[7],[3,'dataItem']]],[[7],[3,'lxPoiId']]]])
Z([[6],[[7],[3,'dataItem']],[3,'coupon_id']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'section']],[3,'sectionKey']],[1,'GOODS_COUPON_INFO_CELL']],[[2,'==='],[[7],[3,'discountsRequestType']],[1,1]]])
Z([[8],'dataCouponCell',[[7],[3,'dataItem']]])
Z([3,'coupon-cellview'])
Z([[6],[[7],[3,'activityDetail']],[3,'itemCouponTip']])
Z(z[22])
Z(z[28])
Z([3,'onClickReceiveCoupon'])
Z([3,'couponCellContainer'])
Z([[7],[3,'dataCouponCell']])
Z([3,'couponCellLeftContainer'])
Z([[2,'==='],[[6],[[7],[3,'dataCouponCell']],[3,'coupon_status']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'dataCouponCell']],[3,'coupon_status']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.wxml'];d_[x[0]]={}
d_[x[0]]["activity-cellview"]=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var b=x[0]+':activity-cellview'
r.wxVkey=b
gg.f=$gdc(f_["./components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon-cellview"]=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var b=x[0]+':coupon-cellview'
r.wxVkey=b
gg.f=$gdc(f_["./components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',32,'class',1,'data-item',2],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',35,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,36,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,37,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var lAK=_mz(z,'lx-expose',['bid',0,'lab',1],[],e,s,gg)
var aBK=_n('view')
_rz(z,aBK,'class',2,e,s,gg)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,3,e,s,gg)){tCK.wxVkey=1
var bEK=_v()
_(tCK,bEK)
if(_oz(z,4,e,s,gg)){bEK.wxVkey=1
}
bEK.wxXCkey=1
}
var oFK=_v()
_(aBK,oFK)
var xGK=function(fIK,oHK,cJK,gg){
var oLK=_v()
_(cJK,oLK)
if(_oz(z,9,fIK,oHK,gg)){oLK.wxVkey=1
var cMK=_n('view')
_rz(z,cMK,'class',10,fIK,oHK,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,11,fIK,oHK,gg)){oNK.wxVkey=1
}
var lOK=_n('view')
_rz(z,lOK,'class',12,fIK,oHK,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,13,fIK,oHK,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,14,fIK,oHK,gg)){tQK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
_(cMK,lOK)
oNK.wxXCkey=1
_(oLK,cMK)
}
var eRK=_v()
_(cJK,eRK)
var bSK=function(xUK,oTK,oVK,gg){
var cXK=_n('view')
_rz(z,cXK,'class',19,xUK,oTK,gg)
var hYK=_v()
_(cXK,hYK)
if(_oz(z,20,xUK,oTK,gg)){hYK.wxVkey=1
var oZK=_v()
_(hYK,oZK)
var c1K=_oz(z,22,xUK,oTK,gg)
var o2K=_gd(x[0],c1K,e_,d_)
if(o2K){
var l3K=_1z(z,21,xUK,oTK,gg) || {}
var cur_globalf=gg.f
oZK.wxXCkey=3
o2K(l3K,l3K,oZK,gg)
gg.f=cur_globalf
}
else _w(c1K,x[0],1,2418)
}
var a4K=_mz(z,'lx-expose',['bid',23,'lab',1,'uniqueKey',2],[],xUK,oTK,gg)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,26,xUK,oTK,gg)){t5K.wxVkey=1
var e6K=_v()
_(t5K,e6K)
var b7K=_oz(z,28,xUK,oTK,gg)
var o8K=_gd(x[0],b7K,e_,d_)
if(o8K){
var x9K=_1z(z,27,xUK,oTK,gg) || {}
var cur_globalf=gg.f
e6K.wxXCkey=3
o8K(x9K,x9K,e6K,gg)
gg.f=cur_globalf
}
else _w(b7K,x[0],1,2776)
}
t5K.wxXCkey=1
_(cXK,a4K)
hYK.wxXCkey=1
_(oVK,cXK)
return oVK
}
eRK.wxXCkey=4
_2z(z,17,bSK,fIK,oHK,gg,eRK,'dataItem','index','index')
oLK.wxXCkey=1
return cJK
}
oFK.wxXCkey=4
_2z(z,7,xGK,e,s,gg,oFK,'section','index','index')
var eDK=_v()
_(aBK,eDK)
if(_oz(z,29,e,s,gg)){eDK.wxVkey=1
}
tCK.wxXCkey=1
eDK.wxXCkey=1
_(lAK,aBK)
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.wxml'] = [$gwx_XC_19, './components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.wxml'];else __wxAppCode__['components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.wxml'] = $gwx_XC_19( './components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.wxml' );
	;__wxRoute = "components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer";__wxRouteBegin = true;__wxAppCurrentFile__="components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.js";define("components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../../../utils/mix.js")),i=t(require("./js/sg-discount-detail.js")),o=require("../../../../adapter/api.js"),n={lifetimes:{attached:function(){this.initDiscountDetailData(),this.initActivityDetail(),this.requestDiscountDetailData()},detached:function(){}},properties:{poiId:{type:String,value:""},poiIdStr:{type:String,value:""},activityDetail:{type:Object,value:""},cartCouponInfo:{type:Object,value:""},totalPrice:{type:String,value:""},productList:{type:Array,value:""}},observers:{},data:{coupon_info_list:[],activityDetail:{activityBenefits:[{actId:0,desc:"",effective:!1,iconUrl:"",name:"",reduceFree:0}],originalBoxTotalPrice:0,originalBoxTotalTitle:"",outTitle:"",subTitle:"",totalActivityReduce:0,totalActivityReduceTitle:"",totalCouponReduce:0,totalCouponReduceTitle:"",totalOriginalItemsPrice:0,totalOriginalItemsTitle:"",totalReduce:0,reduceFree:0},cartCouponInfo:{total_price_after_recommend_coupon:"",recommend_coupon_info:{activityId:"",couponId:"",sgItemCouponActivityId:"",sgItemCouponViewId:"",wmCouponViewId:"",sgItemCouponInfoList:[]},recommend_coupon_title:"",coupon_after_price:0},totalPrice:0,discountsRequestType:0,mDiscountCouponList:[],sectionDataT:[{key:0,data:[],sectionKey:""}],activityArr:[],couponsDiscountArr:[],activityTotalAmount:0,couponTotalAmount:0,hasNewUserCoupon:!1,lxPoiId:""},methods:{onCloseDiscountDetailLayerTap:function(t){this.triggerEvent("closeDiscountDetailEvent",t,{})},onClickReceiveCoupon:function(t){var e=t.currentTarget.dataset.item;e&&0===e.coupon_status&&(this._clickCouponAction(e),this.receiveCoupon(e))},handleCouponReceiveSuccess:function(t){this.triggerEvent("onLayerCouponReceivedSuccess",t,{})},onNavigateToLogin:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{detail:{afterLoginAction:"",type:1}},e=t.detail,i=e.afterLoginAction,n=e.type;(0,o.Login)({type:n,afterLoginAction:i,login_entry:1})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,e.default)(n,i.default));
},{isPage:false,isComponent:true,currentFile:'components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.js'});require("components/cart/component/sg-discount-detail-float-layer/sg-discount-detail-float-layer.js");