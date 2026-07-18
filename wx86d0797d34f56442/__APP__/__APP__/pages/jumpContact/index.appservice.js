$gwx_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_58 || [];
function gz$gwx_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'noResult']]]])
Z([[7],[3,'noResult']])
Z([3,'_error'])
Z([3,'_success'])
Z([3,'popup'])
Z([3,' transform: translate(-50%, -60%);'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_58=true;
var x=['./pages/jumpContact/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_58_1()
var aZO=_v()
_(r,aZO)
if(_oz(z,0,e,s,gg)){aZO.wxVkey=1
var b3O=_n('loading')
_(aZO,b3O)
}
var t1O=_v()
_(r,t1O)
if(_oz(z,1,e,s,gg)){t1O.wxVkey=1
}
var e2O=_v()
_(r,e2O)
if(_oz(z,2,e,s,gg)){e2O.wxVkey=1
}
var o4O=_mz(z,'popup',['bind:error',3,'bind:success',1,'id',2,'popupContainerStyle',3],[],e,s,gg)
_(r,o4O)
aZO.wxXCkey=1
aZO.wxXCkey=3
t1O.wxXCkey=1
e2O.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jumpContact/index.wxml'] = [$gwx_XC_58, './pages/jumpContact/index.wxml'];else __wxAppCode__['pages/jumpContact/index.wxml'] = $gwx_XC_58( './pages/jumpContact/index.wxml' );
	;__wxRoute = "pages/jumpContact/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jumpContact/index.js";define("pages/jumpContact/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";wx.getSystemInfoSync();var t=require("../../api/index.js");Page({data:{options:{},loading:!0,noResult:!1,contactUrl:"",activeData:{title:"京东健康",backColor:"#710DC3",buttonImg:"https://img12.360buyimg.com/imagetools/jfs/t1/178512/12/3431/68562/609a490eEf15c10ac/eaa2411fb4515381.png",dialogTitle:["按引导打开京东健康APP","领取更多用户权益"],stepImg:"https://img14.360buyimg.com/imagetools/jfs/t1/185788/31/2696/930087/6094ad61E4f7af455/e112749719cc03ab.gif",dialogButtonImg:"https://img14.360buyimg.com/imagetools/jfs/t1/180860/5/2615/66068/6093be6bE863c2841/c9b317e11517cd0a.png",cardImg:"#710DC3",cardTitle:"京东健康互联网医院",type:1,cardUrl:""}},onLoad:function(o){var a=this;if(this.setData({options:o,noResult:!1,loading:!0}),!o.activityId)return wx.showToast({title:"缺少参数，请退出重试",icon:"none",duration:2e3}),void this.setData({noResult:!0});t.requestApi("getActivityInfo",{activityId:o.activityId},"POST").then((function(t){"0000"===t.code&&t.data?(a.setData({activeData:t.data}),a.setData({contactUrl:t.data.cardUrl||"/pages/jumpContact/index?activityId=".concat(o.activityId)})):(wx.showToast({title:t.msg,icon:"none",duration:2e3}),a.setData({noResult:!0})),a.setData({loading:!1}),wx.setNavigationBarTitle({title:a.data.activeData.title})}))},refresh:function(){this.onLoad(this.data.options)},onReady:function(){this.popup=this.selectComponent("#popup")},showPopup:function(){this.popup.showPopup()},_error:function(){console.log("你点击了取消"),this.popup.hidePopup()},_success:function(){console.log("你点击了确定"),this.popup.hidePopup()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/jumpContact/index.js'});require("pages/jumpContact/index.js");