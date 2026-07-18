$gwx5_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_26 || [];
function gz$gwx5_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'poi-item'])
Z([3,'onSelectPoi'])
Z(z[0])
Z([[7],[3,'index']])
Z([1,78])
Z([1,'background: #FFFFFF; border: 1px solid #E0E0E0; border-radius: 10rpx; margin-right: 16rpx; flex-shrink: 0; overflow: hidden;'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'poi']],[3,'pic_url']])
Z(z[4])
Z([[6],[[7],[3,'poi']],[3,'high_commission_label']])
Z([3,'background-color: #f5f5f5'])
Z([3,'选择商家'])
Z([3,'middle'])
Z([3,'page-container'])
Z([[7],[3,'isLoading']])
Z([[8],'show',[[7],[3,'isLoading']]])
Z([3,'page-loading'])
Z([[7],[3,'isEmpty']])
Z([3,'#F5F5F5'])
Z([3,'onSwitchAddress'])
Z([3,'no-addr-new'])
Z(z[20])
Z([1,true])
Z([[4],[[5],[1,'没有可选择的门店哦~']]])
Z(z[22])
Z([3,'切换地址'])
Z([[2,'!'],[[7],[3,'searchName']]])
Z([3,'b_waimai_7ujlf5m5_mv'])
Z([3,'lxAllPoiView'])
Z(z[22])
Z([3,'all-poi-item'])
Z([[7],[3,'poiList']])
Z([3,'b_waimai_ruidvccl_mv'])
Z([3,'lxPoiView'])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z(z[22])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[1,'--']],[[6],[[7],[3,'item']],[3,'poi_id_str']]])
Z([[9],[[9],[[8],'poi',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'selectPoi',[[7],[3,'selectPoi']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_26=true;
var x=['./sub-activity-inner/select-poi/index.wxml','../../components/page-loading/index.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["poi-item"]=function(e,s,r,gg){
var z=gz$gwx5_XC_26_1()
var b=x[0]+':poi-item'
r.wxVkey=b
gg.f=$gdc(f_["./sub-activity-inner/select-poi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2],[],e,s,gg)
var oD=_mz(z,'lazyload-image',['height',4,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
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
var z=gz$gwx5_XC_26_1()
var xEM=e_[x[0]].i
var oFM=e_[x[0]].j
_ai(xEM,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var fGM=_mz(z,'nav-bar',['showBack',-1,'navStyle',10,'title',1,'titlePlace',2],[],e,s,gg)
_(r,fGM)
var cHM=_n('view')
_rz(z,cHM,'class',13,e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,14,e,s,gg)){hIM.wxVkey=1
var oJM=_v()
_(hIM,oJM)
var cKM=_oz(z,16,e,s,gg)
var oLM=_gd(x[0],cKM,e_,d_)
if(oLM){
var lMM=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oJM.wxXCkey=3
oLM(lMM,lMM,oJM,gg)
gg.f=cur_globalf
}
else _w(cKM,x[0],1,2365)
}
else if(_oz(z,17,e,s,gg)){hIM.wxVkey=2
var aNM=_mz(z,'error',['bgColor',18,'bind:tabErrorBase',1,'btnStyle',2,'img',3,'isInner',4,'messageList',5,'show',6,'textConfirm',7],[],e,s,gg)
_(hIM,aNM)
}
else{hIM.wxVkey=3
var tOM=_v()
_(hIM,tOM)
if(_oz(z,26,e,s,gg)){tOM.wxVkey=1
var ePM=_mz(z,'lx-event',['bid',27,'bind:moduleOnShow',1,'needTrigger',2,'uniqueKey',3],[],e,s,gg)
_(tOM,ePM)
}
var bQM=_v()
_(hIM,bQM)
var oRM=function(oTM,xSM,fUM,gg){
var hWM=_mz(z,'lx-event',['bid',32,'bind:moduleOnShow',1,'data-poiidstr',2,'needTrigger',3,'uniqueKey',4],[],oTM,xSM,gg)
var oXM=_v()
_(hWM,oXM)
var cYM=_oz(z,38,oTM,xSM,gg)
var oZM=_gd(x[0],cYM,e_,d_)
if(oZM){
var l1M=_1z(z,37,oTM,xSM,gg) || {}
var cur_globalf=gg.f
oXM.wxXCkey=3
oZM(l1M,l1M,oXM,gg)
gg.f=cur_globalf
}
else _w(cYM,x[0],1,3446)
_(fUM,hWM)
return fUM
}
bQM.wxXCkey=4
_2z(z,31,oRM,e,s,gg,bQM,'item','index','')
tOM.wxXCkey=1
tOM.wxXCkey=3
}
hIM.wxXCkey=1
hIM.wxXCkey=3
hIM.wxXCkey=3
_(r,cHM)
xEM.pop()
oFM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/select-poi/index.wxml'] = [$gwx5_XC_26, './sub-activity-inner/select-poi/index.wxml'];else __wxAppCode__['sub-activity-inner/select-poi/index.wxml'] = $gwx5_XC_26( './sub-activity-inner/select-poi/index.wxml' );
	;__wxRoute = "sub-activity-inner/select-poi/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/select-poi/index.js";define("sub-activity-inner/select-poi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/nav.js"),s=e(require("../../utils/throttle.js")),o=e(require("../../utils/business/errorInfoReport.js")),n=require("../../api/analytics.js"),c=n.manual_pv,l=n.event,p=require("../../api/index.js").inviteSearchNearPoiByName,h=require("../../pages/base.js"),d=require("../../adapter/index.js"),u=d.InitPage,_=d.globalData,m=require("../../utils/mix.js"),g=require("../../weapp-redux/index.js").connect;u(m(h({data:{isLoading:!0,showAll:!1,pagination:{hasMore:!0,pageSize:20,pageNum:0},locName:"未获取定位，请选择",isLoadingPois:!1},onLoad:function(e){var a=e||{},i=a.poi_id_str,t=a.from_page;this.poi_id_str=i,this.from_page=t,"new-user-coupon"===this.from_page&&this.onSearchPoi({poi_id_str:i}),_.selectPoiInfo=null},onShow:function(){c({c_id:"c_waimai_rkryp0fc"}),this.loading(!1),"address-select"===this.from_page&&this.onSearch()},onKeyInput:function(e){this.searchName=e.detail.value.trimStart(),this.data.showClear&&this.setData({showClear:!1})},onSearchClick:function(){l({event_type:"click",val_bid:"b_waimai_9bwy9jcb_mc",val_lab:{keyword:this.searchName||-999}}),this.onSearch()},onSearch:function(){this.searchName||this.setData({searchName:""}),this.setData({pagination:{hasMore:!0,pageSize:20,pageNum:0}}),this.onSearchPoi({searchName:this.searchName})},onClearKey:function(){this.setData({showClear:!1,searchName:"",pagination:{hasMore:!0,pageSize:20,pageNum:0}}),this.searchName="",this.onSearchPoi({poi_id_str:this.poi_id_str})},onSearchPoi:function(){var e=arguments,r=this;return t(a().mark((function t(){var s,n,c,h,d,u,_,m,g,v,f,N,S;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=e.length>0&&void 0!==e[0]?e[0]:{},r.error(),c=(n=s||{}).poi_id_str,h=n.searchName,d=n.selectedPoi,u=r.data.pagination,_=u.pageNum,m=u.pageSize,0===r.data.pagination.pageNum&&r.setData({isLoading:!0,searchName:h,isEmpty:!1,showAll:!1}),a.prev=5,a.next=8,p(i(i({},s),{},{pageNum:_,pageSize:m}));case 8:if(a.t0=a.sent,a.t0){a.next=11;break}a.t0={};case 11:g=a.t0,o.default.raptorSetMetric("SGinviteSearchNearPoiByNameApiSuccess",1),v={selectPoi:c||d||"",searchName:s.searchName,showClear:!!s.searchName,isLoading:!1,isEmpty:!g.list||0===g.list.length,poiList:0===_?g.list||[]:r.data.poiList.concat(g.list),pagination:{pageNum:_,pageSize:m,hasMore:!0}},g.pagination&&g.pagination.nextPage?v.pagination.pageNum=g.pagination.nextPage:v.pagination.hasMore=!1,r.setData(v,(function(){o.default.raptorSetMetric("SGinviteSearchNearPoiByNameRenderedSuccess",1)})),g.list&&g.list.length&&l({event_type:"view",val_bid:"b_waimai_7ujlf5m5_mv",val_lab:{keyword:s.searchName||-999,supply_status:1}}),g.list&&0!==g.list.length||r.lxSwitchAddressView(),a.next=23;break;case 20:a.prev=20,a.t1=a.catch(5),a.t1.code?(f=a.t1.code,N=a.t1.msg,o.default.raptorSetMetric("SGInviteSearchNearPoiByNameApiFail",1,{code:f,msg:N}),12===a.t1.code&&0===r.data.pagination.pageNum?r.setData({isLoading:!1,poiList:[],isEmpty:!0}):r.data.pagination.pageNum>0?r.setData({isLoadingPois:!1}):(r.setError(s),r.setData({isLoading:!1,poiList:[]}))):(S=a.t1 instanceof Error?"".concat(a.t1):a.t1,o.default.reportErrorInfo("sg-on-search-poi-js-error",S));case 23:case"end":return a.stop()}}),t,null,[[5,20]])})))()},setError:function(e){var a=this;this.error({ok:function(){a.setData({isLoading:!0}),a.onSearchPoi(e)},message:"网络走丢了",img:"no-net",textOK:"重新加载",bgColor:"#F5F5F5"})},onSelectPoi:function(e){var a=(e||{}).currentTarget,i=(void 0===a?{}:a).dataset,t=(void 0===i?{}:i).index,r={poi_id_str:"",poi_name:""};if(t>-1){var s=this.data.poiList[t]||{},n=s.poi_id_str,c=s.name;r={poi_id_str:n,poi_name:c}}this.setData({selectPoi:r.poi_id_str},(function(){_.selectPoiInfo=r,wx.navigateBack({fail:function(e){o.default.reportErrorInfo("SGInviteSelectPoiBackjsError","".concat(e))}})})),l({event_type:"click",val_bid:"b_waimai_ruidvccl_mc",val_lab:{keyword:this.searchName||-999,poi_id:r.poi_id_str||-999}})},onSwitchAddress:function(){l({event_type:"click",val_bid:"b_waimai_n5u4655v_mc",val_lab:{keyword:this.searchName||-999,supply_status:0}}),(0,r.goAddressSelect)()},lxPoiView:function(e){var a=(e||{}).currentTarget.dataset.poiidstr;l({event_type:"view",val_bid:"b_waimai_ruidvccl_mv",val_lab:{keyword:this.searchName||-999,poi_id:a||-999}})},lxAllPoiView:function(){l({event_type:"view",val_bid:"b_waimai_ruidvccl_mv",val_lab:{keyword:this.searchName||-999,poi_id:-999}})},lxSwitchAddressView:function(){l({event_type:"view",val_bid:"b_waimai_7ujlf5m5_mv",val_lab:{keyword:this.searchName||-999,supply_status:0}})},onReachBottom:function(){this.data.pagination.hasMore&&this.onSearchPoi({searchName:this.searchName,selectedPoi:this.poi_id_str})},onLocClick:(0,s.default)((function(){l({event_type:"click",val_bid:"b_waimai_mfuz4nft_mc"}),this.from_page="address-select",(0,r.goAddressSelect)()}),500),onGetLocationmmp:function(){this.setData({pagination:{pageNum:0,hasMore:!0,pageSize:20}}),"address-select"===this.from_page&&this.onSearchPoi({searchName:this.searchName})}}),g((function(e){return{locName:e.recipient.address}}),(function(){return{}}))));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/select-poi/index.js'});require("sub-activity-inner/select-poi/index.js");