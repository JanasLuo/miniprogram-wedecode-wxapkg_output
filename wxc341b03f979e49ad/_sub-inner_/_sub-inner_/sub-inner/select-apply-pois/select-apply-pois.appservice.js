$gwx11_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_23 || [];
function gz$gwx11_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'page-container fst-root'])
Z([3,'navbar-card'])
Z(z[2])
Z([[7],[3,'scope_inner']])
Z([[2,'>'],[[7],[3,'awayPoiCount']],[1,0]])
Z([[2,'&&'],[[7],[3,'nearby_poilist']],[[6],[[7],[3,'nearby_poilist']],[3,'length']]])
Z([3,'section'])
Z([[9],[[9],[[8],'scope_inner',[1,true]],[[8],'locName',[[7],[3,'locName']]]],[[8],'locState',[[7],[3,'locState']]]])
Z(z[2])
Z([3,'idx'])
Z([3,'nearbyItem'])
Z([[7],[3,'nearby_poilist']])
Z(z[10])
Z([3,'onClickNearbyPoiItem'])
Z([3,'onPoiListItemShow'])
Z([[7],[3,'nearbyItem']])
Z([[2,'||'],[[7],[3,'nearbyItem']],[[4],[[5]]]])
Z([[7],[3,'textWidth']])
Z([[2,'&&'],[[7],[3,'hasNearbyMore']],[[6],[[7],[3,'nearby_poilist']],[3,'length']]])
Z([[7],[3,'isShowEmptyImg']])
Z(z[7])
Z([[9],[[9],[[8],'scope_inner',[1,false]],[[8],'awayPoiCount',[[7],[3,'awayPoiCount']]]],[[8],'isShow',[[7],[3,'showAwayPoiList']]]])
Z(z[2])
Z([[7],[3,'showAwayPoiList']])
Z(z[10])
Z([3,'awayItem'])
Z([[7],[3,'away_poilist']])
Z(z[10])
Z([3,'onClickAwayPoiItem'])
Z([3,'onPoiListItemShowAway'])
Z([[7],[3,'awayItem']])
Z([[2,'||'],[[7],[3,'awayItem']],[[4],[[5]]]])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_23=true;
var x=['./sub-inner/select-apply-pois/select-apply-pois.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["navbar-card"]=function(e,s,r,gg){
var z=gz$gwx11_XC_23_1()
var b=x[0]+':navbar-card'
r.wxVkey=b
gg.f=$gdc(f_["./sub-inner/select-apply-pois/select-apply-pois.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',3,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_23_1()
var bSK=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var oTK=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,6,e,s,gg)){xUK.wxVkey=1
var oVK=_n('view')
_rz(z,oVK,'class',7,e,s,gg)
var fWK=_v()
_(oVK,fWK)
var cXK=_oz(z,9,e,s,gg)
var hYK=_gd(x[0],cXK,e_,d_)
if(hYK){
var oZK=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
fWK.wxXCkey=3
hYK(oZK,oZK,fWK,gg)
gg.f=cur_globalf
}
else _w(cXK,x[0],1,1102)
var c1K=_n('view')
var l3K=_v()
_(c1K,l3K)
var a4K=function(e6K,t5K,b7K,gg){
var x9K=_mz(z,'poi-list',['bind:onClickPoiItem',14,'bind:onPoiListItemShow',1,'customInfo',2,'poiList',3,'textWidth',4],[],e6K,t5K,gg)
_(b7K,x9K)
return b7K
}
l3K.wxXCkey=4
_2z(z,12,a4K,e,s,gg,l3K,'nearbyItem','idx','idx')
var o2K=_v()
_(c1K,o2K)
if(_oz(z,19,e,s,gg)){o2K.wxVkey=1
}
o2K.wxXCkey=1
_(oVK,c1K)
_(xUK,oVK)
}
else if(_oz(z,20,e,s,gg)){xUK.wxVkey=2
}
var o0K=_n('view')
_rz(z,o0K,'class',21,e,s,gg)
var cBL=_v()
_(o0K,cBL)
var hCL=_oz(z,23,e,s,gg)
var oDL=_gd(x[0],hCL,e_,d_)
if(oDL){
var cEL=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
cBL.wxXCkey=3
oDL(cEL,cEL,cBL,gg)
gg.f=cur_globalf
}
else _w(hCL,x[0],1,1858)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,24,e,s,gg)){fAL.wxVkey=1
var oFL=_v()
_(fAL,oFL)
var lGL=function(tIL,aHL,eJL,gg){
var oLL=_mz(z,'poi-list',['bind:onClickPoiItem',29,'bind:onPoiListItemShow',1,'customInfo',2,'poiList',3,'textWidth',4],[],tIL,aHL,gg)
_(eJL,oLL)
return eJL
}
oFL.wxXCkey=4
_2z(z,27,lGL,e,s,gg,oFL,'awayItem','idx','idx')
}
fAL.wxXCkey=1
fAL.wxXCkey=3
_(oTK,o0K)
xUK.wxXCkey=1
xUK.wxXCkey=3
_(r,oTK)
bSK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/select-apply-pois/select-apply-pois.wxml'] = [$gwx11_XC_23, './sub-inner/select-apply-pois/select-apply-pois.wxml'];else __wxAppCode__['sub-inner/select-apply-pois/select-apply-pois.wxml'] = $gwx11_XC_23( './sub-inner/select-apply-pois/select-apply-pois.wxml' );
	;__wxRoute = "sub-inner/select-apply-pois/select-apply-pois";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/select-apply-pois/select-apply-pois.js";define("sub-inner/select-apply-pois/select-apply-pois.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../@babel/runtime/helpers/defineProperty"),i=require("../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../adapter/index.js"),o=require("../../api/index.js"),r=t(require("../../pages/base.js")),n=t(require("../../utils/business/errorInfoReport.js")),c=t(require("../../utils/get-poi-id.js")),u=require("../../weapp-redux/index.js").connect,d=require("../../utils/business/get-nearest-address.js"),l=require("../../components/midas-simple/outlet.js"),p=require("../../api/analytics.js"),h=p.event,_=p.manual_pv,f={color:"#25C88B"},y={status:3,color:"#CCCCCC"},g={status:0,color:"#37A2EE"},v={status:1,color:"#FFA735"},m=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e={closed:!1,status:"",statusDesc:"",statusColor:""},i=t.status,s=t.closing_tips,a=t.status_desc,o=t.shipping_time_info;if(i===y.status)s?(e.closed=!1,e.status=s,e.statusColor=f.color):(e.closed=!0,e.status=a,e.statusColor=y.color);else if(o){var r=o.reservation_status,n=o.status_content,c=o.desc_content;e.closed=!1,e.status=n,e.statusDesc=c,r===g.status?e.statusColor=g.color:r===v.status&&(e.statusColor=v.color)}else s&&(e.closed=!1,e.status=s,e.statusColor=f.color);return e},w={data:{hasMore:!1,hasNearbyMore:!0,isLoading:!1,showModalLoading:!1,nearby_poilist:[],away_poilist:[],awayPoiCount:0,showAwayPoiList:!1,locState:"loading",textWidth:{},customInfoNearby:{isNearbyPoi:!0},customInfoAway:{isNearbyPoi:!1},isShowEmptyImg:!1,locationInit:!1},onLoad:function(t){var e=this;return s(i().mark((function s(){var a,o,r,n,c,u,d;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:a=t.activityId,o=void 0===a?"":a,r=t.extra,n=void 0===r?"":r,c=t.isMultiple,u=void 0!==c&&c,d=t.g_source,e.extra=n,e.g_source=d,e.activityId=o,e.isFirstLoadAway_poilist=!1,e.pageIndex=0,e.pageNearByIndex=0,e.isMultiple=JSON.parse(u),wx.hideShareMenu(),e.fetchCouponPoisNearby();case 10:case"end":return i.stop()}}),s)})))()},onShow:function(){l.clearImpression("poi-list"),l.triggerScroll(),this.setAddresses(),_({c_id:"c_waimai_5b6ffbpj",val_lab:{custom:{coupon_source:2,g_source:this.g_source}}})},isGetLocation:function(){var t=this._getState().wx,e=t.latitude,i=t.longitude;e&&i?(this.fetchCouponPoisNearby(),this.setAddresses()):this.setData({locationInit:!0})},onGetLocation:function(){this.fetchCouponPoisNearby(),this.setAddresses()},setAddresses:function(){var t=this;return s(i().mark((function e(){var s,a,r,n,c,u,l,p,h,_;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=t.data,a=s.hasLogin,r=s.locName,n=t._getState(),c=n.wx,u=c.latitude,l=c.longitude,u&&l||t.setData({locationInit:!0}),(p=Boolean(r))||!a){e.next=17;break}return h=null,e.prev=6,e.next=9,(0,o.addrGet)({type:1});case 9:_=e.sent,h=d(u,l,_),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(6),console.error(e.t0);case 16:h&&(p=!0,t.setData({locName:h.address}));case 17:p?t.setData({locState:"done"}):t.setData({locState:"fail"});case 18:case"end":return e.stop()}}),e,null,[[6,13]])})))()},onHide:function(){},onUnload:function(){},onReachBottom:function(){if(this.data.hasNearbyMore){if(this.data.isLoading)return;this.pageNearByIndex=this.pageNearByIndex+1,this.fetchCouponPoisNearby()}else{if(!this.isFirstLoadAway_poilist||!this.data.hasMore)return;if(!this.data.showAwayPoiList)return;if(this.data.isLoading)return;this.pageIndex=this.pageIndex+1,this.fetchCouponPoisAway()}},switchBtn:function(){this.setData({showAwayPoiList:!this.data.showAwayPoiList}),this.isFirstLoadAway_poilist||(this.isFirstLoadAway_poilist=!0,this.fetchCouponPoisAway())},fetchCouponPoisNearby:function(){var t=this,i={params:{extra:this.extra,is_multiple:this.isMultiple,activity_id:this.activityId,coupon_id:0,source_type:2,page_size:20,page_index:this.pageNearByIndex||0},success:function(i){n.default.raptorSetMetric("SGWXApplyPoisAPIRequestSuccess",1);var s=t.processPoiList(!0,i),a=s.awayPoiCount,o=s.poiList,r=s.hasMore;t.loading(!1),r||o&&0!==o.length||0!==t.data.nearby_poilist.length?t.metricsFMP(e({hasNearbyMore:r,awayPoiCount:a},"nearby_poilist[".concat(t.data.nearby_poilist.length,"]"),o),{key:"fst"},(function(){t.data.isLoading=!1,n.default.raptorSetMetric("SGWXApplyPoisRenderSuccess",1)})):t.setData({awayPoiCount:a,nearby_poilist:[],isShowEmptyImg:!0,hasNearbyMore:r},(function(){t.data.isLoading=!1,n.default.raptorSetMetric("SGWXApplyPoisRenderSuccess",1)}))},failed:function(e){var i=e||{},s=i.code,a=i.message;t.metricsFMP({nearby_poilist:[],isShowEmptyImg:!0},{key:"fst"},(function(){t.data.isLoading=!1})),t.showError(),s?n.default.raptorSetMetric("SGWXApplyPoisAPIRequestFailed",1,{code:s,message:a}):n.default.reportErrorInfo("sg-applyPois-error",e)}};this.fetchData(o.couponPoisNearby,i)},fetchCouponPoisAway:function(){var t=this,i={params:{activity_id:this.activityId,coupon_id:0,source_type:2,page_size:20,page_index:this.pageIndex||0},success:function(i){var s=t.processPoiList(!1,i),a=s.hasMore,o=s.poiList;t.loading(!1),a||o&&0!==o.length||0!==t.data.away_poilist.length?t.setData(e({hasMore:a},"away_poilist[".concat(t.data.away_poilist.length,"]"),o),(function(){t.data.isLoading=!1})):t.setData({hasMore:a,away_poilist:[]},(function(){t.data.isLoading=!1}))},failed:function(){t.showError()}};this.fetchData(o.couponPoisAway,i)},fetchData:function(t,e){var a=this;return s(i().mark((function s(){var o,r,n,c;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(o=e.params,r=void 0===o?{}:o,n=e.success,c=e.failed,i.prev=1,a.loading(!0),a.data.isLoading=!0,i.t0=n,!i.t0){i.next=11;break}return i.t1=n,i.next=9,t(r);case 9:i.t2=i.sent,(0,i.t1)(i.t2);case 11:i.next=16;break;case 13:i.prev=13,i.t3=i.catch(1),c&&c(i.t3);case 16:return i.prev=16,a.loading(!1),a.data.isLoading=!1,i.finish(16);case 20:case"end":return i.stop()}}),s,null,[[1,13,16,20]])})))()},processPoiList:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=t?"nearby_poilist":"away_poilist",s=e[i],a=[],o=e.has_more,r=void 0!==o&&o,n=e.away_poi_count,c=void 0===n?0:n;return s&&0!==s.length?(s.forEach((function(t){if(t&&t.name){var e={id:t.id,poi_id_str:t.poi_id_str,routeUrl:t.scheme,poiImage:t.pic_url,tagImage:t.poi_type_icon,poiName:t.name,score:t.wm_poi_score,monthlySale:{text:t.month_sales_tip},deliveryTime:{text:t.delivery_time_tip},deliveryDistance:{text:t.distance},floorPrice:{text:t.min_price_tip},deliveryFee:{text:t.shipping_fee_tip},originDeliveryFee:t.origin_shipping_fee_tip,isSpecialDelivery:1===t.delivery_type,discountList:[],label_info:t.label_info};Object.assign(e,m(t)),a.push(Object.assign({},e))}})),{awayPoiCount:c,hasMore:r,poiList:a}):{hasMore:r,poiList:[],awayPoiCount:c}},showError:function(){this.toast({message:"附近暂无商家, 请确认您的地址~"})},onClickAwayPoiItem:function(t){var e=t.detail.currentTarget.dataset,i=e.index,s=e.customInfo,a=(0,c.default)(s[i].id,s[i].poi_id_str);h({event_type:"click",val_bid:"b_71wm5qk1",val_lab:{poi_id:a,index:i,custom:{is_service:0,coupon_source:2}}}),this.toast({message:"已超出配送范围"})},onPoiListItemShowAway:function(t){var e=t.detail.currentTarget.dataset,i=e.index,s=e.customInfo,a=(0,c.default)(s[i].id,s[i].poi_id_str);h({event_type:"view",val_bid:"b_iqgo6g69",val_lab:{poi_id:a,index:i,custom:{is_service:s.isNearbyPoi?1:0,coupon_source:2}}})},onPoiListItemShow:function(t){var e=t.detail.currentTarget.dataset,i=e.index,s=e.customInfo,a=(0,c.default)(s[i].id,s[i].poi_id_str);h({event_type:"view",val_bid:"b_iqgo6g69",val_lab:{poi_id:a,index:i,custom:{is_service:s.isNearbyPoi?1:0,coupon_source:2}}})},onClickNearbyPoiItem:function(t){var e=t.detail.currentTarget.dataset,i=e.index,s=e.customInfo,a=(0,c.default)(s[i].id,s[i].poi_id_str);h({event_type:"click",val_bid:"b_71wm5qk1",val_lab:{poi_id:a,index:i,custom:{is_service:1,coupon_source:2}}})}};(0,a.InitPage)(u((function(t){var e=t.recipient.address,i=t.user.token;return{locName:e,hasLogin:Boolean(i)}}))((0,r.default)(w)),null);
},{isPage:true,isComponent:true,currentFile:'sub-inner/select-apply-pois/select-apply-pois.js'});require("sub-inner/select-apply-pois/select-apply-pois.js");