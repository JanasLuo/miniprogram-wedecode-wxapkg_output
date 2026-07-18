$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'choose-cinema-page'])
Z([[2,'!'],[[7],[3,'locationError']]])
Z([[7],[3,'showCinemaListModal']])
Z([3,'onCinemaListDataUpdate'])
Z([3,'onCinemaListModalHide'])
Z([[7],[3,'cinemaId']])
Z([[7],[3,'cinemaList']])
Z([[7],[3,'investmentId']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'external-pop-slider'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./pages/dealsub/choose-cinema.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
var oB=e_[x[0]].j
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,2,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'cinema-list-modal',['bind:cinemaListDataUpdate',3,'bind:cinemaListModalHide',1,'cinemaId',2,'cinemaList',3,'investmentId',4],[],e,s,gg)
_(cF,hG)
}
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
_(r,oD)
var xC=_v()
_(r,xC)
if(_oz(z,8,e,s,gg)){xC.wxVkey=1
var oH=_mz(z,'yoda-slider',['bind:sliderEvent',9,'externalPopSlider',1,'id',2,'title',3],[],e,s,gg)
_(xC,oH)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
xC.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/dealsub/choose-cinema.wxml'] = [$gwx5_XC_0, './pages/dealsub/choose-cinema.wxml'];else __wxAppCode__['pages/dealsub/choose-cinema.wxml'] = $gwx5_XC_0( './pages/dealsub/choose-cinema.wxml' );
	;__wxRoute = "pages/dealsub/choose-cinema";__wxRouteBegin = true;__wxAppCurrentFile__="pages/dealsub/choose-cinema.js";define("pages/dealsub/choose-cinema.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},e=getApp();e.MoviePage({data:{investmentId:null,cinemaId:null,cinemaList:[],showCinemaListModal:!1,locationError:!1},onLoad:function(t){this.options=t,this.investmentId=+t.investmentId,this.cinemaId=+t.cinemaId,this.locationError=+t.locationError;var n=this;wx.getSetting({success:function(t){t.authSetting["scope.userLocation"]||wx.authorize({scope:"scope.userLocation",success:function(t){e.models.location.fetch(!0).then((function(t){t&&n.getCinemaList(t,!0)})).catch((function(t){n.getCinemaList()}))},fail:function(t){}})}}),this.setData({investmentId:this.investmentId,cinemaId:this.cinemaId,locationError:this.locationError}),this.getCinemaList()},onShow:function(){},getCinemaList:function(t,n){var i=this,o=this,a={investmentId:this.data.investmentId};return t&&(a.lat=t.latitude,a.lng=t.longitude,a.ci=t.locationCity.id),e.request().get("/mmcs/cinema/v1/good/cinema.json").query(a).header({token:e.$user.token}).host("api").ta().end().then((function(t){var a=t.body;200===t.statusCode&&a.success&&(o.setData({cinemaList:a.data.cinemaList,investmentName:a.data.investmentName}),wx.setNavigationBarTitle({title:""+a.data.investmentName})),n&&e.goto("/pages/dealsub/deal-center?cinemaId="+a.data.cinemaList[0].id+"&from=offline&isChoose=true&investmentId="+i.data.investmentId+"&hasLocation=1",!0)})).catch((function(t){o.toast("影院列表 网络请求失败"),o.reportError(Object.assign(t,{message:"cinema-list-modal - 请求影院列表: 初始请求失败"}),{report:!0})}))},onCinemaListModalHide:function(){this.setData({showCinemaListModal:!1})},onCinemaListModalShow:function(){this.setData({showCinemaListModal:!0})},onCinemaListDataUpdate:function(t){var n=this;t.detail&&t.detail.cinemaId&&this.setData({showCinemaListModal:!1},(function(){e.goto("/pages/dealsub/deal-center?cinemaId="+t.detail.cinemaId+"&from=offline&investmentId="+n.data.investmentId+"&isChoose=true&hasLocation=2",!0)}))},openLocation:function(){var t=this;return e.wx2promiseify(wx.showModal,{content:"需要先授权定位才可获取您的位置信息",showCancel:!0,confirmText:"打开定位"}).then((function(t){if(t.confirm)return e.wx2promiseify(wx.openSetting);throw Error("用户拒绝打开定位")})).then((function(n){throw n.authSetting&&n.authSetting["scope.userLocation"]&&e.models.location.fetch(!0).then((function(e){e&&t.getCinemaList(e,!0)})).catch((function(e){t.getCinemaList()})),Error("获取定位授权失败")}))},isEmptyObj:function(e){return e&&"object"===(void 0===e?"undefined":t(e))&&0===Object.keys(e).length}})}();
},{isPage:true,isComponent:true,currentFile:'pages/dealsub/choose-cinema.js'});require("pages/dealsub/choose-cinema.js");