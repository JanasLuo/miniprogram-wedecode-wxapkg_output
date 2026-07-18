$gwx39_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_4 || [];
function gz$gwx39_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c_mp_train_detail_addtrip_click'])
Z([3,'c_train_share_checktrip_click'])
Z([[7],[3,'fromUid']])
Z([[7],[3,'loadSuccess']])
Z([[2,'&&'],[[7],[3,'isLoadCompleted']],[[2,'!'],[[7],[3,'loadSuccess']]]])
Z([[7],[3,'smartTripId']])
Z([3,'0'])
Z(z[3])
Z([3,'showStopStationLayerEventListener'])
Z([[7],[3,'trainCardInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1
}
function gz$gwx39_XC_4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2
__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loadSuccess']])
Z([3,'container'])
Z([[2,'=='],[[7],[3,'theme']],[1,1]])
Z([[7],[3,'actionCode']])
Z([[7],[3,'cardStatus']])
Z([[7],[3,'detailUrl']])
Z([[7],[3,'addActionCode']])
Z([[7],[3,'checktripActionCode']])
Z([[7],[3,'fromUid']])
Z([[7],[3,'smartTripId']])
Z([[7],[3,'theme']])
Z([[7],[3,'showFailView']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_4=true;
var x=['./pages/schedule/pages/cardShare/trainShare/trainShare.wxml','./pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_4_1()
var hYD=_mz(z,'detail-card-container',['addActionCode',0,'checktripActionCode',1,'fromUid',1,'loadSuccess',2,'showFailView',3,'smartTripId',4,'theme',5],[],e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,7,e,s,gg)){oZD.wxVkey=1
var c1D=_mz(z,'train-compt',['bindshowStopStationLayer',8,'trainCardInfo',1],[],e,s,gg)
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
_(r,hYD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_XC_4_2()
var l3D=_v()
_(r,l3D)
if(_oz(z,0,e,s,gg)){l3D.wxVkey=1
var t5D=_n('view')
_rz(z,t5D,'class',1,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,2,e,s,gg)){e6D.wxVkey=1
var b7D=_mz(z,'detail-header-compt',['actionCode',3,'cardStatus',1,'detailUrl',2],[],e,s,gg)
_(e6D,b7D)
}
var o8D=_n('slot')
_(t5D,o8D)
var x9D=_mz(z,'bottom-options',['addActionCode',6,'checktripActionCode',1,'fromUid',2,'smartTripId',3,'theme',4],[],e,s,gg)
_(t5D,x9D)
e6D.wxXCkey=1
e6D.wxXCkey=3
_(l3D,t5D)
}
var a4D=_v()
_(r,a4D)
if(_oz(z,11,e,s,gg)){a4D.wxVkey=1
var o0D=_n('loading-fail')
_(a4D,o0D)
}
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardShare/trainShare/trainShare.wxml'] = [$gwx39_XC_4, './pages/schedule/pages/cardShare/trainShare/trainShare.wxml'];else __wxAppCode__['pages/schedule/pages/cardShare/trainShare/trainShare.wxml'] = $gwx39_XC_4( './pages/schedule/pages/cardShare/trainShare/trainShare.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'] = [$gwx39_XC_4, './pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'];else __wxAppCode__['pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'] = $gwx39_XC_4( './pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml' );
	;__wxRoute = "pages/schedule/pages/components/detailCardContainer/detailCardContainer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/components/detailCardContainer/detailCardContainer.js";define("pages/schedule/pages/components/detailCardContainer/detailCardContainer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{smartTripId:{type:String,value:""},fromUid:{type:Number,value:0},theme:{type:Number,value:0},addActionCode:{type:String,value:""},checktripActionCode:{type:String,value:""},cardStatus:String,detailUrl:String,actionCode:String,loadSuccess:{type:Boolean,value:!1},showFailView:{type:Boolean,value:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/schedule/pages/components/detailCardContainer/detailCardContainer.js'});require("pages/schedule/pages/components/detailCardContainer/detailCardContainer.js");;__wxRoute = "pages/schedule/pages/cardShare/trainShare/trainShare";__wxRouteBegin = true;__wxAppCurrentFile__="pages/schedule/pages/cardShare/trainShare/trainShare.js";define("pages/schedule/pages/cardShare/trainShare/trainShare.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../cwx/cwx.js"),t=require("./biz.js"),r=require("../../../utils/util.js"),e=require("../../sendService.js"),i=require("./data.js");(0,a.CPage)({pageId:"10650007450",checkPerformance:!0,_queryParam:void 0,_isFloat:!1,data:{isLoadCompleted:!1,loadSuccess:!1,trainCardInfo:null,smartTripId:""},onLoad:function(a){this._queryParam=a||{},a&&a.smartTripId?this.loadData():this.loadFail(),wx.showShareMenu({withShareTicket:!0})},onPullDownRefresh:function(){this._isFloat?wx.stopPullDownRefresh():this.loadData()},showStopStationLayerEventListener:function(a){wx.j("ZdD"),this._isFloat=a.detail.result},onShareAppMessage:function(a){var t=this;return"button"===a.from&&this.ubtTrace(102324,{actionCode:"c_mp_train_detail_share_click",actionType:"click"}),{title:"车次·".concat(this.data.trainCardInfo.trainName,"·").concat(this.data.trainCardInfo.departureCityName,"-").concat(this.data.trainCardInfo.arrivalCityName,"·").concat(this.data.trainCardInfo.departureDate),path:"/pages/schedule/pages/cardShare/trainShare/trainShare?smartTripId=".concat(this._queryParam.smartTripId,"&signature=").concat(this._queryParam.signature||""),imageUrl:"https://pages.ctrip.com/schedule/photo/sku_wxshare_train.png",success:function(a){wx.j("7Dz"),(0,r.shareSuccess)(a,t)}}},loadLocalData:function(){wx.j("siD"),this.setData({loadSuccess:!0,isLoadCompleted:!0,trainCardInfo:(0,t.loadNeededCardData)(i.localTrainCardDetail)})},loadData:function(){var a=this;wx.j("ya0");var r={smartTripId:this._queryParam.smartTripId||"",signature:this._queryParam.signature?decodeURIComponent(this._queryParam.signature):""};(0,e.fetchShareCard)(this._queryParam.smartTripId,this._queryParam.uid,r).then((function(r){if(wx.j("T0k"),!r||!r.trainCard)throw new Error("trainCardInfo error");a.setData({loadSuccess:!0,isLoadCompleted:!0,trainCardInfo:(0,t.loadNeededCardData)(r),fromUid:a._queryParam.uid,smartTripId:a._queryParam.smartTripId}),a.data.trainCardInfo&&!a.data.trainCardInfo.isFixed&&wx.hideShareMenu(),wx.stopPullDownRefresh()})).catch((function(t){wx.j("pTA"),wx.stopPullDownRefresh(),a.loadFail()}))},loadFail:function(){wx.j("dLf"),this.setData({loadSuccess:!1,isLoadCompleted:!0})}});
},{isPage:true,isComponent:true,currentFile:'pages/schedule/pages/cardShare/trainShare/trainShare.js'});require("pages/schedule/pages/cardShare/trainShare/trainShare.js");