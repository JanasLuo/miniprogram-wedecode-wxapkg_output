$gwx2_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_57 || [];
function gz$gwx2_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'kaka-box '],[[2,'||'],[[2,'!'],[[7],[3,'isSignIn']]],[1,'kaka-box--sign']]])
Z([3,'toMyScore'])
Z([3,'kaka__content__text'])
Z([3,'#666D7F'])
Z([3,'arrow'])
Z([3,'12'])
Z([3,'advert'])
Z([3,'toLogin'])
Z([[6],[[7],[3,'newRenderTasks']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_57=true;
var x=['./activity-package/welfare/components/auto-kaka/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_57_1()
var xGK=_n('view')
_rz(z,xGK,'class',0,e,s,gg)
var oHK=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fIK=_mz(z,'vant-icon',['color',3,'name',1,'size',2],[],e,s,gg)
_(oHK,fIK)
_(xGK,oHK)
var cJK=_mz(z,'auto-steps-task',['bind:advert',6,'bind:login',1,'item',2],[],e,s,gg)
_(xGK,cJK)
_(r,xGK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-kaka/index.wxml'] = [$gwx2_XC_57, './activity-package/welfare/components/auto-kaka/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-kaka/index.wxml'] = $gwx2_XC_57( './activity-package/welfare/components/auto-kaka/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-kaka/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-kaka/index.js";define("activity-package/welfare/components/auto-kaka/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},n=require("../../../utils/helper.js");Component({properties:{totalFormat:{type:String,value:""},taskList:{type:Array,observer:function(e){this.initBlock()}}},data:{loading:!0,userInfo:"",isLogin:"",isSignIn:!1,newRenderTasks:[]},pageLifetimes:{show:function(){this.getUserData()}},methods:{getUserData:(0,i.default)((function(){this._asyncUserInfo()}),300),_asyncUserInfo:function(){var e=this;return r(t().mark((function r(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,n.getUserInfo)();case 2:i=t.sent,e.setData({userInfo:i,isLogin:i&&i.userid>0,loading:!1});case 4:case"end":return t.stop()}}),r)})))()},toLogin:function(){this.triggerEvent("login"),getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:3})},toMyScore:(0,i.default)((function(){(0,n.isLogin)()?(wx.navigateTo({url:"/activity-package/welfare/my-record/index"}),getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:4})):this.toLogin()}),300),clickRule:(0,i.default)((function(){this.triggerEvent("clickRule")}),200),clickCashOut:function(){wx.navigateTo({url:"/activity-package/welfare/cash-out/index"})},initBlock:function(){var e=this;this.__renderTimer&&clearTimeout(this.__renderTimer),this.__renderTimer=setTimeout((function(){e.renderList(),clearTimeout(e.__renderTimer)}),200)},renderList:function(){var e=this;return r(t().mark((function r(){var i,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.data.taskList,n=i.filter((function(e){return e&&!e.status})),e.setData({newRenderTasks:n});case 3:case"end":return t.stop()}}),r)})))()},advert:function(){this.triggerEvent("advert")}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-kaka/index.js'});require("activity-package/welfare/components/auto-kaka/index.js");