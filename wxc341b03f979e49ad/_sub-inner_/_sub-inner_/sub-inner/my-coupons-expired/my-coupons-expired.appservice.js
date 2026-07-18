$gwx11_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_9 || [];
function gz$gwx11_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container page-container-abs'])
Z([3,'onScrollBottom'])
Z([3,'page-scroll'])
Z([3,'true'])
Z([[2,'=='],[[7],[3,'sourceType']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([[7],[3,'couponList']])
Z([[6],[[7],[3,'coupon']],[3,'id']])
Z([[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'disabled',[1,true]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'coupon'])
Z([[2,'=='],[[7],[3,'sourceType']],[1,2]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'commodity-coupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_9=true;
var x=['./sub-inner/my-coupons-expired/my-coupons-expired.wxml','../../components/coupon/coupon.wxml','../../components/coupon/commodity-coupon.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_9_1()
var cRC=_n('view')
_rz(z,cRC,'class',0,e,s,gg)
var hSC=e_[x[0]].i
var oTC=e_[x[0]].j
_ai(hSC,x[1],e_,x[0],1,49)
_ai(hSC,x[2],e_,x[0],1,100)
_ic(x[3],e_,x[0],e,s,cRC,gg);
var cUC=_mz(z,'scroll-view',['bindscrolltolower',1,'class',1,'scrollY',2],[],e,s,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,4,e,s,gg)){oVC.wxVkey=1
var lWC=_v()
_(oVC,lWC)
if(_oz(z,5,e,s,gg)){lWC.wxVkey=1
var aXC=_v()
_(lWC,aXC)
var tYC=function(b1C,eZC,o2C,gg){
var o4C=_v()
_(o2C,o4C)
var f5C=_oz(z,10,b1C,eZC,gg)
var c6C=_gd(x[0],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,9,b1C,eZC,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[0],1,380)
return o2C
}
aXC.wxXCkey=2
_2z(z,7,tYC,e,s,gg,aXC,'item','index','{{coupon.id}}')
}
lWC.wxXCkey=1
}
else if(_oz(z,11,e,s,gg)){oVC.wxVkey=2
var o8C=_v()
_(oVC,o8C)
if(_oz(z,12,e,s,gg)){o8C.wxVkey=1
var c9C=_v()
_(o8C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_v()
_(tCD,bED)
var oFD=_oz(z,17,aBD,lAD,gg)
var xGD=_gd(x[0],oFD,e_,d_)
if(xGD){
var oHD=_1z(z,16,aBD,lAD,gg) || {}
var cur_globalf=gg.f
bED.wxXCkey=3
xGD(oHD,oHD,bED,gg)
gg.f=cur_globalf
}
else _w(oFD,x[0],1,706)
return tCD
}
c9C.wxXCkey=2
_2z(z,14,o0C,e,s,gg,c9C,'item','index','{{coupon.id}}')
}
o8C.wxXCkey=1
}
oVC.wxXCkey=1
_(cRC,cUC)
hSC.pop()
hSC.pop()
oTC.pop()
_(r,cRC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/my-coupons-expired/my-coupons-expired.wxml'] = [$gwx11_XC_9, './sub-inner/my-coupons-expired/my-coupons-expired.wxml'];else __wxAppCode__['sub-inner/my-coupons-expired/my-coupons-expired.wxml'] = $gwx11_XC_9( './sub-inner/my-coupons-expired/my-coupons-expired.wxml' );
	;__wxRoute = "sub-inner/my-coupons-expired/my-coupons-expired";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/my-coupons-expired/my-coupons-expired.js";define("sub-inner/my-coupons-expired/my-coupons-expired.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../@babel/runtime/helpers/defineProperty"),o=require("../../adapter/index.js"),i=require("../../api/analytics.js").manual_pv,a=require("../../pages/base.js"),r=require("../../api/index.js").getPoiCouponList,n=a({data:{hasMore:!1,sourceType:"0",couponList:[]},pageIndex:0,source:"0",subSource:"0",onLoad:function(e){var t=e.source,s=void 0===t?"0":t,o=e.subSource,i=void 0===o?"0":o;this.source=s,this.subSource=i,this.pageMetricsHandler=this.startMetricsPoint("page_load_speed"),this.setData({sourceType:s}),this.fetchCouponList(),this.initTitle()},initTitle:function(){var e="美团闪购";"0"===this.source?e="美团红包":"2"===this.source&&"1"===this.subSource?e="美团商家劵":"2"===this.source&&"2"===this.subSource&&(e="美团商品劵"),this.setNavigationBarTitle({title:e})},onShow:function(){var e="";"0"===this.source?e="3":"2"===this.source&&(e=this.subSource),i({c_id:"c_waimai_dd3paihc",val_lab:{custom:{coupon_source:e}}})},onClickShowMoreRules:function(e){var t=e.currentTarget.dataset.index;this.setData(s({},"couponList[".concat(t,"].showMoreRules"),!this.data.couponList[t].showMoreRules))},processList:function(e){e.forEach((function(e){e.showMoreRules=!1}))},fetchCouponList:function(){var e=this,t={params:{source:this.source,subSource:this.subSource,valid:!1,pageIndex:this.pageIndex,pageSize:20},success:function(t){e.pageMetricsHandler&&e.pageMetricsHandler.add();var s=t.pageVo.hasMore,o=t.user_coupon_list;e.processList(o);var i=e.data.couponList.concat(o);0===i.length&&e.showEmpty(),e.setData({couponList:i,hasMore:s},(function(){e.pageMetricsHandler&&e.pageMetricsHandler.end()}))},failed:function(){e.showEmpty()}};this.fetchData(r,t)},fetchData:function(s,o){var i=this;return t(e().mark((function t(){var a,r,n,c,u,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=o.params,r=void 0===a?{}:a,n=o.success,c=o.failed,i.loading(!0),e.prev=2,i.setData({isNetLoading:!0}),e.t0=n,!e.t0){e.next=11;break}return e.t1=n,e.next=9,s(r);case 9:e.t2=e.sent,(0,e.t1)(e.t2);case 11:e.next=18;break;case 13:e.prev=13,e.t3=e.catch(2),u=e.t3.code,h=e.t3.message,c&&c(u,h);case 18:return e.prev=18,i.loading(!1),i.setData({isNetLoading:!1}),e.finish(18);case 22:case"end":return e.stop()}}),t,null,[[2,13,18,22]])})))()},onScrollBottom:function(){this.data.isNetLoading||this.data.hasMore&&(this.pageIndex=this.pageIndex+1,this.fetchCouponList())},onShowMoreRules:function(e){var t=e.currentTarget.dataset.index;this.setData(s({},"couponList[".concat(t,"].showMoreRules"),!this.data.couponList[t].showMoreRules))},showEmpty:function(){this.setData({couponList:[],hasMore:!1});var e="券";"0"===this.source?e="红包":"2"===this.source&&"1"===this.subSource?e="商家劵":"2"===this.source&&"2"===this.subSource&&(e="商品劵"),this.error({img:"no-coupon",message:"您没有无效".concat(e,"~")})}});(0,o.InitPage)(n);
},{isPage:true,isComponent:true,currentFile:'sub-inner/my-coupons-expired/my-coupons-expired.js'});require("sub-inner/my-coupons-expired/my-coupons-expired.js");