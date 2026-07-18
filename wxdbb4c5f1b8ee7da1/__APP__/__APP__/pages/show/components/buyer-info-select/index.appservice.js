$gwx_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_73 || [];
function gz$gwx_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'select'])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[7],[3,'list']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_73=true;
var x=['./pages/show/components/buyer-info-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_73_1()
var bQEB=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var oREB=_v()
_(bQEB,oREB)
if(_oz(z,2,e,s,gg)){oREB.wxVkey=1
var xSEB=_v()
_(oREB,xSEB)
var oTEB=function(cVEB,fUEB,hWEB,gg){
var cYEB=_v()
_(hWEB,cYEB)
if(_oz(z,5,cVEB,fUEB,gg)){cYEB.wxVkey=1
}
cYEB.wxXCkey=1
return hWEB
}
xSEB.wxXCkey=2
_2z(z,3,oTEB,e,s,gg,xSEB,'item','index','id')
}
oREB.wxXCkey=1
_(r,bQEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/buyer-info-select/index.wxml'] = [$gwx_XC_73, './pages/show/components/buyer-info-select/index.wxml'];else __wxAppCode__['pages/show/components/buyer-info-select/index.wxml'] = $gwx_XC_73( './pages/show/components/buyer-info-select/index.wxml' );
	;__wxRoute = "pages/show/components/buyer-info-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/buyer-info-select/index.js";define("pages/show/components/buyer-info-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function i(r,s){try{var o=e[r](s),a=o.value}catch(t){return void n(t)}if(!o.done)return Promise.resolve(a).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(a)}("next")}))}}var e=getApp(),n=require("../../../../scripts/store");Component({properties:{max:{type:Number,default:3},projectId:{type:String,default:""}},data:{count:1,list:[],selectedList:[],maxNumber:3},attached:function(){this.onGetBuyerInfo()},pageLifetimes:{show:function(){this.onGetBuyerInfo()}},methods:{onGetBuyerInfo:function(){var t=this;e.request().config("loading",1).get("/maoyansh/myshow/ajax/buyer/queryList").query({pId:this.data.projectId}).end().then((function(t){return t.body})).then((function(n){if(403===n.code&&e.login(),200===n.code&&n.data){var i=n.data,r=t.data.selectedList.slice(0);i=i.map((function(e){return 0===t.data.selectedList.length?e.isProjectBuyer&&r.push(e):e.isProjectBuyer=r.some((function(t){return t.id===e.id})),e})),t.setData({list:i,selectedList:r})}else wx.showToast({title:n.msg,icon:"none"})}))},isProjectBuyer:function(t){return!!this.data.selectedList.find((function(e){return e.id===t}))},showBuyerEdit:function(t,e){var n=this.data.projectId;wx.navigateTo({url:"/pages/showsubs/general-info/buyer-info?projectId="+n})},onSubmit:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var e,i,r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e=n.data,i=e.selectedList,r=e.count,i.length>r?wx.showToast({title:"仅支持添加1个购票人信息哦",icon:"none"}):n.triggerEvent("on-selectBuyerInfo",{selectedList:i,modelVisible:!1});case 2:case"end":return t.stop()}}),t,n)})))()},onAddTap:function(t){this.data.list.length>=this.data.maxNumber?wx.showToast({title:"最多添加3个购票人信息，请编辑/删除已有信息~",icon:"none"}):(n.set("isFirstAdd",{isFirstAdd:!this.data.list.length}),this.showBuyerEdit(this.data.list))},onEditTap:function(t){var e=t.target.dataset.index,i=this.data.list,r=i[e];try{n.set("edited-buyerInfo",r)}catch(t){}this.showBuyerEdit(i,i[e])},onDelTap:function(t){var n=this,i=t.currentTarget.dataset.index,r=this.data.list[i];return e.wx2promiseify(wx.showModal,{title:"提示",content:"确定删除此用户？",cancelText:"取消",confirmText:"确定"}).then((function(t){t.confirm&&e.request().config("loading",1).get("https://wx.maoyan.com/maoyansh/myshow/ajax/buyer/delete").query({id:r.id,token:e.$user.token,sellChannel:7}).end().then((function(t){return t.body})).then((function(t){var e=(t.data,t.code);t.msg,200!==e&&wx.showToast({title:"msg",icon:"none"}),n.setData({list:n.data.list.filter((function(t){return t.id!==r.id}))}),n.isProjectBuyer(r.id)&&n.setData({selectedList:[]}),n.triggerEvent("on-selectBuyerInfo",{selectedList:n.data.selectedList,modelVisible:!0})}))}))},onBuyerInfoSelect:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var i,r,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.target.dataset.index,r=n.data.list[i],n.isProjectBuyer(r.id)?(r.isProjectBuyer=!1,n.setData({selectedList:[]})):(r.isProjectBuyer=!0,n.data.selectedList.map((function(t){1==t.isProjectBuyer&&(t.isProjectBuyer=!1)})),n.data.list.map((function(t){t.isProjectBuyer=r.id===t.id})),n.setData({selectedList:[r]})),(s=n.data.list.slice()).splice(i,1,r),n.setData({list:s});case 6:case"end":return t.stop()}}),t,n)})))()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/buyer-info-select/index.js'});require("pages/show/components/buyer-info-select/index.js");