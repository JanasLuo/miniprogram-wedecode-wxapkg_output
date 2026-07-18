$gwx17_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_3 || [];
function gz$gwx17_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'readyToRender']])
Z([[6],[[7],[3,'poiList']],[3,'length']])
Z([3,'onDelete'])
Z([3,'onMoved'])
Z(z[1])
Z([1,150])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_3=true;
var x=['./modules/trails/components/sendloctocar/sendloctocar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_3_1()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var x5=_v()
_(o4,x5)
if(_oz(z,1,e,s,gg)){x5.wxVkey=1
var o6=_mz(z,'left-slide',['bind:click-rightarea',2,'bind:moved',1,'count',2,'leftSlideWidth',3],[],e,s,gg)
_(x5,o6)
}
else{x5.wxVkey=2
}
x5.wxXCkey=1
x5.wxXCkey=3
}
var f7=_n('modal')
_rz(z,f7,'id',6,e,s,gg)
_(r,f7)
o4.wxXCkey=1
o4.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/components/sendloctocar/sendloctocar.wxml'] = [$gwx17_XC_3, './modules/trails/components/sendloctocar/sendloctocar.wxml'];else __wxAppCode__['modules/trails/components/sendloctocar/sendloctocar.wxml'] = $gwx17_XC_3( './modules/trails/components/sendloctocar/sendloctocar.wxml' );
	;__wxRoute = "modules/trails/components/sendloctocar/sendloctocar";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/components/sendloctocar/sendloctocar.js";define("modules/trails/components/sendloctocar/sendloctocar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=r(require("../../../../dry/authManager/index")),i=r(require("../../PushLocToCar")),n=r(require("../../ipxHelper"));function r(t){return t&&t.__esModule?t:{default:t}}var s=getApp().tms,c=wx,u=function(t){return setTimeout((function(){throw new Error(t)}),0)};n.default.init(),Component({properties:{wecarId:{type:String,value:"",observer:function(t){t&&this.renderHistoryPoiList()}}},data:{isIPX:n.default.isIPX(),readyToRender:!1,poiList:[],canPush:!0},methods:{renderHistoryPoiList:function(){var t=this;c.showNavigationBarLoading(),i.default.queryPoiList(this.data.wecarId).then((function(e){c.hideNavigationBarLoading(),t.setData({poiList:e.locPoiList||[],readyToRender:!0}),e.showGuide&&t.showNewUserGuide()})).catch((function(e){t.setData({readyToRender:!0}),c.hideNavigationBarLoading(),wx.showToast({title:"获取数据失敗",icon:"none"}),u({err:e,errName:"发送位置到车页面获取poi列表失败"})}))},pushToCar:function(t){var e=this;this.checkBeyondMaxTimesOnOneDay()?wx.showModal({title:"提示",content:"您已超过今日发送次数上限",showCancel:!1,confirmText:"确认",confirmColor:"#1569f3",complete:c.navigateBack}):(wx.showLoading({title:"发送中...",mask:!0}),i.default.pushToCar(this.data.wecarId,t).then((function(){wx.hideLoading(),wx.showToast({title:"发送成功"}),e.renderHistoryPoiList(),e.updatePushDate()})).catch((function(o){wx.showToast({title:"发送失败",icon:"error"}),setTimeout(c.navigateBack,1e3),u({err:o,poi:t,wecarId:e.data.wecarId,errName:"发送位置到车失败"})})))},onPoiClick:function(t){if(this.data.canPush){var e=t.currentTarget.dataset.index,o=this.data.poiList[e];if(!o)throw new Error("poi信息为空");this.pushToCar(o)}},onDelete:function(t){var e=this,a=this.data.poiList[t.detail];if(!a)throw new Error("poi信息为空");wx.showLoading({title:"删除中...",mask:!0}),i.default.deletePoi(a,this.data.wecarId).then((function(){wx.hideLoading(),wx.showToast({title:"删除成功"});var a=o(e.data.poiList);a.splice(t.detail,1),e.setData({poiList:a})})).catch((function(t){wx.hideLoading(),wx.showToast({title:"删除失败",icon:"error"}),u({err:t,poi:a,wecarId:e.data.wecarId,errName:"发送位置到车页面删除poi失败"})}))},onMoved:function(t){var e=!0;t.detail<0&&(e=!1),this.setData({canPush:e})},chooseLocation:function(){var t=this;this.checkLocationAuth().then((function(){c.chooseLocation({success:function(o){var a=e({},o);a.lat="".concat(o.latitude),a.lng="".concat(o.longitude),t.pushToCar(a)}})})).catch((function(){wx.showToast({title:"您沒有打开授权",icon:"none"})}))},checkLocationAuth:function(){var e=this;return a.default.requireAuth([{authName:"userLocation",param:{type:"gcj02"}}],{showUserInfoAuthModal:function(){e.setData({showUserInfoModal:!0})}}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o=e||[],a=t(o,1),i=a[0];return void 0!==i.latitude?Promise.resolve(e):Promise.reject(e)})).catch((function(t){return Promise.reject(t)}))},checkBeyondMaxTimesOnOneDay:function(){var t=wx.getStorageSync("pushLocToCarData");if(!t)return!1;var e=t.date,o=t.count;return e===s.dateToString()&&o>=10},updatePushDate:function(){var t=wx.getStorageSync("pushLocToCarData");if(t){var e=t.date,o=t.count;e===s.dateToString()?wx.setStorageSync("pushLocToCarData",{date:s.dateToString(),count:o+1}):wx.setStorageSync("pushLocToCarData",{date:s.dateToString(),count:1})}else wx.setStorageSync("pushLocToCarData",{date:s.dateToString(),count:1})},showNewUserGuide:function(){wx.showModal({title:"发目的地到车功能发布啦",content:"小程序搜索目的地，发送到爱车，即可发起导航",showCancel:!1,confirmText:"我知道啦",confirmColor:"#1569f3"})}},tmsAutoReport:!0,tmsReportEvents:[{name:"chooseLocation",type:"bind:tap"},{name:"onDelete",type:"bind:click-rightarea"},{name:"onMoved",type:"bind:moved"},{name:"onPoiClick",type:"bind:tap"}],tmsComponentName:"sendloctocar"});
},{isPage:false,isComponent:true,currentFile:'modules/trails/components/sendloctocar/sendloctocar.js'});require("modules/trails/components/sendloctocar/sendloctocar.js");