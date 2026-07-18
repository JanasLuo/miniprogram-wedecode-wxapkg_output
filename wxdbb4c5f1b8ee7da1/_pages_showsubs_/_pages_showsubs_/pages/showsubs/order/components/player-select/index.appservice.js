$gwx14_XC_94=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_94 || [];
function gz$gwx14_XC_94_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'select'])
Z([[6],[[7],[3,'playerInfoList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_94=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_94=true;
var x=['./pages/showsubs/order/components/player-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_94_1()
var bY7=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var oZ7=_v()
_(bY7,oZ7)
if(_oz(z,2,e,s,gg)){oZ7.wxVkey=1
}
oZ7.wxXCkey=1
_(r,bY7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_94";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_94();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/player-select/index.wxml'] = [$gwx14_XC_94, './pages/showsubs/order/components/player-select/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/player-select/index.wxml'] = $gwx14_XC_94( './pages/showsubs/order/components/player-select/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/player-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/player-select/index.js";define("pages/showsubs/order/components/player-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../../../scripts/show/user"),n=((t=e)&&t.__esModule,require("../../../../../scripts/store"),getApp());Component({properties:{collectionId:Number,contestantInstanceId:String},attached:function(){this.getPlayerList()},data:{maxPlayerCount:10,playerInfoList:[],selectedPlayer:null},methods:{onSubmit:function(t){var e=this,a=this.data.collectionId,o=this.data.playerInfoList.find((function(t){return t.isChecked})),s=o.contestantInstanceId,i=void 0===s?null:s;n.request().post("https://wx.maoyan.com/maoyansh/myshow/ajax/enrollActivity/contestant/check").query({token:n.$user.token,sellChannel:7}).send({collectionId:a,contestantInstanceId:i}).header({"content-type":"application/json"}).end().then((function(t){return t.body})).then((function(t){var n=t.data,s=t.code,c=t.msg;200===s&&n?e.triggerEvent("submit",{selected:o,collectionId:a}):200===s?(wx.showToast({title:"信息不完整，请补充完整",icon:"none"}),setTimeout((function(){e.triggerEvent("playerEdit",{contestantInstanceId:i,collectionId:a})}),2e3)):wx.showToast({title:c,icon:"none"})}))},onAddTap:function(t){var e=(t.currentTarget.dataset.index,this.data),n=e.playerInfoList,a=e.maxPlayerCount;n.length>=a?wx.showToast({title:"最多添加 "+a+" 个相关信息，若需新增，请删除或修改",icon:"none"}):this.triggerEvent("playerAdd")},onEditTap:function(t){var e=t.currentTarget.dataset.index,n=this.data,a=n.playerInfoList,o=n.collectionId;this.triggerEvent("playerEdit",{contestantInstanceId:a[e].contestantInstanceId,collectionId:o})},onDelTap:function(t){var e=this,a=t.currentTarget.dataset,o=a.id,s=a.index,i=this.data,c=i.playerInfoList,r=i.collectionId,l=c[s].contestantInstanceId;return n.wx2promiseify(wx.showModal,{title:"提示",content:"确定删除此相关信息？",cancelText:"取消",confirmText:"确定"}).then((function(t){t.confirm&&n.request().config("loading",1).post("https://wx.maoyan.com/maoyansh/myshow/ajax/enrollActivity/contestant/remove").query({contestantInstanceId:o,token:n.$user.token,sellChannel:7}).end().then((function(t){return t.body})).then((function(t){var n=(t.data,t.code),a=t.msg;if(200!==n)e.setData({errorTips:a}),setTimeout((function(){return e.setData({errorTips:!1})}),3e3);else{c.splice(s,1);var i=e.data.selectedPlayer;i&&o===i.contestantInstanceId&&e.setData({selectedPlayer:null}),e.setData({playerInfoList:c}),e.triggerEvent("playerDel",{contestantInstanceId:l,collectionId:r})}}))}))},getPlayerList:function(){var t=this,e=this.data,a=e.collectionId,o=e.contestantInstanceId,s=e.selectedPlayer;return n.request().post("https://wx.maoyan.com/maoyansh/myshow/ajax/enrollActivity/contestant/queryList").query({token:n.$user.token,sellChannel:7,collectionId:a}).config("loading",1).end().then((function(t){return t.body})).then((function(e){var n=e.data,a=e.msg;200===e.code?(o&&((s=n.find((function(t){return t.contestantInstanceId===o}))).isChecked=!0),t.setData({playerInfoList:n.slice(0,t.data.maxPlayerCount),selectedPlayer:s})):wx.showToast({title:a,icon:"none"})}))},onPlayerTap:function(t){var e=t.currentTarget.dataset.index,n=this.data.playerInfoList,a=n[e];a.isChecked?(a.isChecked=!1,this.setData({playerInfoList:n,selectedPlayer:null})):(n.some((function(t){return t.isChecked}))&&(n=n.map((function(t){return t.isChecked=!1,t}))),a.isChecked=!0,this.setData({playerInfoList:n,selectedPlayer:a}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/player-select/index.js'});require("pages/showsubs/order/components/player-select/index.js");