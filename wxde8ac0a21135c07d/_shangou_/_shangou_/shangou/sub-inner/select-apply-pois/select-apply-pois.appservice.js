$gwx56_XC_175=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_175 || [];
function gz$gwx56_XC_175_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_175_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_175_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_175_1=[];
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
Z([3,'onGetLocation'])
Z([1,true])
Z([[7],[3,'locName']])
Z([[7],[3,'locationInit']])
Z([3,'sub_meituan'])
Z([3,'dj-f0523221169493bb'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_175_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_175_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_175=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_175=true;
var x=['./shangou/sub-inner/select-apply-pois/select-apply-pois.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["navbar-card"]=function(e,s,r,gg){
var z=gz$gwx56_XC_175_1()
var b=x[0]+':navbar-card'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/sub-inner/select-apply-pois/select-apply-pois.wxml"],"",1)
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
var z=gz$gwx56_XC_175_1()
var oB1B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var cC1B=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var oD1B=_v()
_(cC1B,oD1B)
if(_oz(z,6,e,s,gg)){oD1B.wxVkey=1
var lE1B=_n('view')
_rz(z,lE1B,'class',7,e,s,gg)
var aF1B=_v()
_(lE1B,aF1B)
var tG1B=_oz(z,9,e,s,gg)
var eH1B=_gd(x[0],tG1B,e_,d_)
if(eH1B){
var bI1B=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
aF1B.wxXCkey=3
eH1B(bI1B,bI1B,aF1B,gg)
gg.f=cur_globalf
}
else _w(tG1B,x[0],1,1102)
var oJ1B=_n('view')
var oL1B=_v()
_(oJ1B,oL1B)
var fM1B=function(hO1B,cN1B,oP1B,gg){
var oR1B=_mz(z,'poi-list',['bind:onClickPoiItem',14,'bind:onPoiListItemShow',1,'customInfo',2,'poiList',3,'textWidth',4],[],hO1B,cN1B,gg)
_(oP1B,oR1B)
return oP1B
}
oL1B.wxXCkey=4
_2z(z,12,fM1B,e,s,gg,oL1B,'nearbyItem','idx','idx')
var xK1B=_v()
_(oJ1B,xK1B)
if(_oz(z,19,e,s,gg)){xK1B.wxVkey=1
}
xK1B.wxXCkey=1
_(lE1B,oJ1B)
_(oD1B,lE1B)
}
else if(_oz(z,20,e,s,gg)){oD1B.wxVkey=2
}
var lS1B=_n('view')
_rz(z,lS1B,'class',21,e,s,gg)
var tU1B=_v()
_(lS1B,tU1B)
var eV1B=_oz(z,23,e,s,gg)
var bW1B=_gd(x[0],eV1B,e_,d_)
if(bW1B){
var oX1B=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
tU1B.wxXCkey=3
bW1B(oX1B,oX1B,tU1B,gg)
gg.f=cur_globalf
}
else _w(eV1B,x[0],1,1858)
var aT1B=_v()
_(lS1B,aT1B)
if(_oz(z,24,e,s,gg)){aT1B.wxVkey=1
var xY1B=_v()
_(aT1B,xY1B)
var oZ1B=function(c21B,f11B,h31B,gg){
var c51B=_mz(z,'poi-list',['bind:onClickPoiItem',29,'bind:onPoiListItemShow',1,'customInfo',2,'poiList',3,'textWidth',4],[],c21B,f11B,gg)
_(h31B,c51B)
return h31B
}
xY1B.wxXCkey=4
_2z(z,27,oZ1B,e,s,gg,xY1B,'awayItem','idx','idx')
}
aT1B.wxXCkey=1
aT1B.wxXCkey=3
_(cC1B,lS1B)
var o61B=_mz(z,'location',['bind:onGetLocation',34,'hideLoc',1,'locName',2,'locationInit',3,'packageType',4,'sceneToken',5],[],e,s,gg)
_(cC1B,o61B)
oD1B.wxXCkey=1
oD1B.wxXCkey=3
_(r,cC1B)
oB1B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_175";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_175();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-inner/select-apply-pois/select-apply-pois.wxml'] = [$gwx56_XC_175, './shangou/sub-inner/select-apply-pois/select-apply-pois.wxml'];else __wxAppCode__['shangou/sub-inner/select-apply-pois/select-apply-pois.wxml'] = $gwx56_XC_175( './shangou/sub-inner/select-apply-pois/select-apply-pois.wxml' );
	;__wxRoute = "shangou/sub-inner/select-apply-pois/select-apply-pois";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-inner/select-apply-pois/select-apply-pois.js";define("shangou/sub-inner/select-apply-pois/select-apply-pois.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=(e(require("../../app.js")),require("../../adapter/index.js")),o=require("../../api/index.js"),r=e(require("../../pages/base.js")),n=e(require("../../utils/business/errorInfoReport.js")),c=e(require("../../utils/get-poi-id.js")),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),d=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=require("../../weapp-redux/index.js").connect,p=require("../../utils/business/get-nearest-address.js"),h=require("../../components/midas-simple/outlet.js"),_=require("../../api/analytics.js"),f=_.event,y=_.manual_pv,g={color:"#25C88B"},v={status:3,color:"#CCCCCC"},m={status:0,color:"#37A2EE"},w={status:1,color:"#FFA735"},b=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t={closed:!1,status:"",statusDesc:"",statusColor:""},i=e.status,a=e.closing_tips,s=e.status_desc,o=e.shipping_time_info;if(i===v.status)a?(t.closed=!1,t.status=a,t.statusColor=g.color):(t.closed=!0,t.status=s,t.statusColor=v.color);else if(o){var r=o.reservation_status,n=o.status_content,c=o.desc_content;t.closed=!1,t.status=n,t.statusDesc=c,r===m.status?t.statusColor=m.color:r===w.status&&(t.statusColor=w.color)}else a&&(t.closed=!1,t.status=a,t.statusColor=g.color);return t},x={data:{hasMore:!1,hasNearbyMore:!0,isLoading:!1,showModalLoading:!1,nearby_poilist:[],away_poilist:[],awayPoiCount:0,showAwayPoiList:!1,locState:"loading",textWidth:{},customInfoNearby:{isNearbyPoi:!0},customInfoAway:{isNearbyPoi:!1},isShowEmptyImg:!1,locationInit:!1},onLoad:function(e){var t=this;return a(i().mark((function a(){var s,o,r,n,c,d,l;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:s=e.activityId,o=void 0===s?"":s,r=e.extra,n=void 0===r?"":r,c=e.isMultiple,d=void 0!==c&&c,l=e.g_source,t.extra=n,t.g_source=l,t.activityId=o,t.isFirstLoadAway_poilist=!1,t.pageIndex=0,t.pageNearByIndex=0,t.isMultiple=JSON.parse(d),u.hideShareMenu(),t.isGetLocation();case 10:case"end":return i.stop()}}),a)})))()},onShow:function(){h.clearImpression("poi-list"),h.triggerScroll(),y({c_id:"c_waimai_5b6ffbpj",val_lab:{custom:{coupon_source:2,g_source:this.g_source}}})},isGetLocation:function(){var e=this._getState().wx,t=e.latitude,i=e.longitude;t&&i?(this.fetchCouponPoisNearby(),this.setAddresses()):this.setData({locationInit:!0})},onGetLocation:function(){this.fetchCouponPoisNearby(),this.setAddresses()},setAddresses:function(){var e=this;return a(i().mark((function t(){var a,s,r,n,c,u,d,l,h,_;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,s=a.hasLogin,r=a.locName,n=e._getState(),c=n.wx,u=c.latitude,d=c.longitude,u&&d||e.setData({locationInit:!0}),(l=Boolean(r))||!s){t.next=17;break}return h=null,t.prev=6,t.next=9,(0,o.addrGet)({type:1});case 9:_=t.sent,h=p(u,d,_),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(6),console.error(t.t0);case 16:h&&(l=!0,e.setData({locName:h.address}));case 17:l?e.setData({locState:"done"}):e.setData({locState:"fail"});case 18:case"end":return t.stop()}}),t,null,[[6,13]])})))()},onHide:function(){},onUnload:function(){},onReachBottom:function(){if(this.data.hasNearbyMore){if(this.data.isLoading)return;this.pageNearByIndex=this.pageNearByIndex+1,this.fetchCouponPoisNearby()}else{if(!this.isFirstLoadAway_poilist||!this.data.hasMore)return;if(!this.data.showAwayPoiList)return;if(this.data.isLoading)return;this.pageIndex=this.pageIndex+1,this.fetchCouponPoisAway()}},switchBtn:function(){this.setData({showAwayPoiList:!this.data.showAwayPoiList}),this.isFirstLoadAway_poilist||(this.isFirstLoadAway_poilist=!0,this.fetchCouponPoisAway())},fetchCouponPoisNearby:function(){var e=this,i={params:{extra:this.extra,is_multiple:this.isMultiple,activity_id:this.activityId,coupon_id:0,source_type:2,page_size:20,page_index:this.pageNearByIndex||0},success:function(i){n.default.raptorSetMetric("SGWXApplyPoisAPIRequestSuccess",1);var a=e.processPoiList(!0,i),s=a.awayPoiCount,o=a.poiList,r=a.hasMore;e.loading(!1),r||o&&0!==o.length||0!==e.data.nearby_poilist.length?e.metricsFMP(t({hasNearbyMore:r,awayPoiCount:s},"nearby_poilist[".concat(e.data.nearby_poilist.length,"]"),o),{key:"fst"},(function(){e.data.isLoading=!1,n.default.raptorSetMetric("SGWXApplyPoisRenderSuccess",1)})):e.setData({awayPoiCount:s,nearby_poilist:[],isShowEmptyImg:!0,hasNearbyMore:r},(function(){e.data.isLoading=!1,n.default.raptorSetMetric("SGWXApplyPoisRenderSuccess",1)}))},failed:function(t){var i=t||{},a=i.code,s=i.message;e.metricsFMP({nearby_poilist:[],isShowEmptyImg:!0},{key:"fst"},(function(){e.data.isLoading=!1})),e.showError(),a?n.default.raptorSetMetric("SGWXApplyPoisAPIRequestFailed",1,{code:a,message:s}):n.default.reportErrorInfo("sg-applyPois-error",t)}};this.fetchData(o.couponPoisNearby,i)},fetchCouponPoisAway:function(){var e=this,i={params:{activity_id:this.activityId,coupon_id:0,source_type:2,page_size:20,page_index:this.pageIndex||0},success:function(i){var a=e.processPoiList(!1,i),s=a.hasMore,o=a.poiList;e.loading(!1),s||o&&0!==o.length||0!==e.data.away_poilist.length?e.setData(t({hasMore:s},"away_poilist[".concat(e.data.away_poilist.length,"]"),o),(function(){e.data.isLoading=!1})):e.setData({hasMore:s,away_poilist:[]},(function(){e.data.isLoading=!1}))},failed:function(){e.showError()}};this.fetchData(o.couponPoisAway,i)},fetchData:function(e,t){var s=this;return a(i().mark((function a(){var o,r,n,c;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(o=t.params,r=void 0===o?{}:o,n=t.success,c=t.failed,i.prev=1,s.loading(!0),s.data.isLoading=!0,i.t0=n,!i.t0){i.next=11;break}return i.t1=n,i.next=9,e(r);case 9:i.t2=i.sent,(0,i.t1)(i.t2);case 11:i.next=16;break;case 13:i.prev=13,i.t3=i.catch(1),c&&c(i.t3);case 16:return i.prev=16,s.loading(!1),s.data.isLoading=!1,i.finish(16);case 20:case"end":return i.stop()}}),a,null,[[1,13,16,20]])})))()},processPoiList:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=e?"nearby_poilist":"away_poilist",a=t[i],s=[],o=t.has_more,r=void 0!==o&&o,n=t.away_poi_count,c=void 0===n?0:n;return a&&0!==a.length?(a.forEach((function(e){if(e&&e.name){var t={id:e.id,poi_id_str:e.poi_id_str,routeUrl:e.scheme,poiImage:e.pic_url,tagImage:e.poi_type_icon,poiName:e.name,score:e.wm_poi_score,monthlySale:{text:e.month_sales_tip},deliveryTime:{text:e.delivery_time_tip},deliveryDistance:{text:e.distance},floorPrice:{text:e.min_price_tip},deliveryFee:{text:e.shipping_fee_tip},originDeliveryFee:e.origin_shipping_fee_tip,isSpecialDelivery:1===e.delivery_type,discountList:[],label_info:e.label_info};Object.assign(t,b(e)),s.push(Object.assign({},t))}})),{awayPoiCount:c,hasMore:r,poiList:s}):{hasMore:r,poiList:[],awayPoiCount:c}},showError:function(){this.toast({message:"附近暂无商家, 请确认您的地址~"})},onClickAwayPoiItem:function(e){var t=e.detail.currentTarget.dataset,i=t.index,a=t.customInfo,s=(0,c.default)(a[i].id,a[i].poi_id_str);f({event_type:"click",val_bid:"b_71wm5qk1",val_lab:{poi_id:s,index:i,custom:{is_service:0,coupon_source:2}}}),this.toast({message:"已超出配送范围"})},onPoiListItemShowAway:function(e){var t=e.detail.currentTarget.dataset,i=t.index,a=t.customInfo,s=(0,c.default)(a[i].id,a[i].poi_id_str);f({event_type:"view",val_bid:"b_iqgo6g69",val_lab:{poi_id:s,index:i,custom:{is_service:a.isNearbyPoi?1:0,coupon_source:2}}})},onPoiListItemShow:function(e){var t=e.detail.currentTarget.dataset,i=t.index,a=t.customInfo,s=(0,c.default)(a[i].id,a[i].poi_id_str);f({event_type:"view",val_bid:"b_iqgo6g69",val_lab:{poi_id:s,index:i,custom:{is_service:a.isNearbyPoi?1:0,coupon_source:2}}})},onClickNearbyPoiItem:function(e){var t=e.detail.currentTarget.dataset,i=t.index,a=t.customInfo,s=(0,c.default)(a[i].id,a[i].poi_id_str);f({event_type:"click",val_bid:"b_71wm5qk1",val_lab:{poi_id:s,index:i,custom:{is_service:1,coupon_source:2}}})}};(0,s.InitPage)(l((function(e){var t=e.recipient.address,i=e.user.token;return{locName:t,hasLogin:Boolean(i)}}))((0,r.default)(x)),d);
},{isPage:true,isComponent:true,currentFile:'shangou/sub-inner/select-apply-pois/select-apply-pois.js'});require("shangou/sub-inner/select-apply-pois/select-apply-pois.js");