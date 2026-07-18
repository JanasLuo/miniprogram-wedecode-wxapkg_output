$gwx28_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_2 || [];
function gz$gwx28_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_2=true;
var x=['./pages/mini/components/collectBtn/collectBtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini/components/collectBtn/collectBtn.wxml'] = [$gwx28_XC_2, './pages/mini/components/collectBtn/collectBtn.wxml'];else __wxAppCode__['pages/mini/components/collectBtn/collectBtn.wxml'] = $gwx28_XC_2( './pages/mini/components/collectBtn/collectBtn.wxml' );
	;__wxRoute = "pages/mini/components/collectBtn/collectBtn";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini/components/collectBtn/collectBtn.js";define("pages/mini/components/collectBtn/collectBtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),o=require("../../common/js/base/index.js"),e=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(o[e]=t[e]);return o.default=t,o}(require("../../../../common/toast/toast.js")),n=require("../../../../common/utils.js"),a=require("../../../../common/login/login.js"),i=require("../../common/js/util/util.js"),c=require("../../../../api/Ptag/Ptag_utils"),r=require("../../common/js/util/report"),s=require("../../common/js/base/report-const");new t.JDComponent({properties:{fData:{type:Object,value:{}},item:{type:Object,value:{}},index:{type:Number,value:""},optionSkuId:{type:String,value:""},optionRecBroker:{type:String,value:""}},behaviors:[],data:{collectIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/174794/39/26140/3966/61dd9307E4da6e4ce/f634745e746f05de.png",cancelCollectionIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/89655/22/20767/3514/61dd9306Ea1c75b16/002dafda9b8d12be.png"},observers:{fData:function(t){this.setData({favorState:t&&t.favorState})}},ready:function(){console.log("收藏数据",this.data.fData)},methods:{collectBtn:(0,n.throttle)(function(t){var o=this.data,e=o.item,n=o.index,a=o.favorState,d=o.optionSkuId,l=o.optionRecBroker,u=new Date,m=((0,i.getProp)(e,"domain.data.page")-1)*(0,i.getProp)(e,"domain.data.pageSize")+(1*n+1);console.log("skuIndex",m),c.PtagUtils.addPtag("138567.98.10",{skuid:d,index:m,itemid:(0,i.getProp)(e,"domain.data.skuInfo.skuId"),cid:(0,i.getProp)(e,"domain.data.skuInfo.category")[2],click_time:(0,i.dateFormat)("YYYY-mm-dd HH:MM:SS",u),broker_info:(0,i.getProp)(e,"domain.data.brokerInfo"),rec_broker:l,page:(0,i.getProp)(e,"domain.data.page"),tpl:(0,i.getProp)(e,"domain.data.tpl")}),a?this.cancelCollection():this.collection(),r.REPORT.click({item:e,index:n,rec_broker:l},{eid:s.COLLECTIONCLICK})},300),collection:function(){var t=this,n=this.data.item,c={skuId:(0,i.getProp)(n,"domain.data.skuInfo.skuId")};(0,o.collectionData)(c).then(function(o){switch(o.code){case"0":t.setData({favorState:!0}),e.show({icon:e.ICON.SUCCESS,content:"收藏成功"});break;case"2":e.show({icon:e.ICON.SUCCESS,content:"您已达收藏上限"});break;case"302":(0,a.doLogin)().then(function(){t.collection()}).catch(function(t){console.log("收藏登录异常",t)});break;default:e.show({icon:e.ICON.ERROR,content:"收藏失败"})}}).catch(function(t){e.show({icon:e.ICON.ERROR,content:"收藏失败"})})},cancelCollection:function(){var t=this,n=this.data.item,c={skuId:(0,i.getProp)(n,"domain.data.skuInfo.skuId")};(0,o.cancelCollectionData)(c).then(function(o){switch(o.code){case"0":t.setData({favorState:!1}),e.show({icon:e.ICON.SUCCESS,content:"取消成功"});break;case"302":(0,a.doLogin)().then(function(){t.cancelCollection()}).catch(function(t){console.log("取消收藏登录异常",t)});break;default:e.show({icon:e.ICON.ERROR,content:"取消失败"})}}).catch(function(t){e.show({icon:e.ICON.ERROR,content:"取消失败"})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini/components/collectBtn/collectBtn.js'});require("pages/mini/components/collectBtn/collectBtn.js");