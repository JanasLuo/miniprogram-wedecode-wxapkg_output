$gwx21_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_3 || [];
function gz$gwx21_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_3=true;
var x=['./pages/usersys/userinfo/interests.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_3_1()
var aRB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
aRB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userinfo/interests.wxml'] = [$gwx21_XC_3, './pages/usersys/userinfo/interests.wxml'];else __wxAppCode__['pages/usersys/userinfo/interests.wxml'] = $gwx21_XC_3( './pages/usersys/userinfo/interests.wxml' );
	;__wxRoute = "pages/usersys/userinfo/interests";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userinfo/interests.js";define("pages/usersys/userinfo/interests.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var c in n)Object.prototype.hasOwnProperty.call(n,c)&&(e[c]=n[c])}return e},t=getApp(),n=require("../../../scripts/config"),c=require("../../../scripts/store");t.MoviePage({data:{apiEnv:n.getEnv(),isSupervip:!0,list:[[{name:"美食",checked:!1},{name:"动漫",checked:!1},{name:"摄影",checked:!1}],[{name:"电影",checked:!1},{name:"体育",checked:!1},{name:"财经",checked:!1}],[{name:"音乐",checked:!1},{name:"游戏",checked:!1},{name:"科技",checked:!1}],[{name:"旅游",checked:!1},{name:"文学",checked:!1},{name:"公益",checked:!1}],[{name:"汽车",checked:!1},{name:"时尚",checked:!1},{name:"宠物",checked:!1}]]},val_cid:"c_494i33q1",onShow:function(){var e=this;this.setData({debug:t.$debug}),t.$user.token?this.loginAfter():t.checkLogin({success:function(){e.loginAfter()}})},onLoad:function(e){var t=this;this.strInterests=e.query,this.strInterests.split("、").forEach((function(e){t.checkedItem(e)}))},loginAfter:function(){},checkedItem:function(e){var t=this.data.list,n=[];t.forEach((function(t){var c=[];t&&t.forEach((function(t){t.name===e&&(t.checked=!t.checked),c.push(t)})),n.push(c)})),this.setData({list:n})},getCheckedNames:function(){var e=[];return this.data.list.forEach((function(t){t.forEach((function(t){t.checked&&e.push(t.name)}))})),e.join(",")},itemTap:function(e){var t=e.target.dataset.name;this.checkedItem(t)},saveTap:function(e){var t=this.getCheckedNames(),n=this.strInterests,a=t.replace(/,/g,"、");this.saveExtInfo({interest:t,callback:function(){wx.navigateBack(),n!==a&&c.set("isInterests",!0)}})},isNotNull:function(e){return void 0!==e},saveExtInfo:function(e){var t=e.occupation,n=e.marriage,c=e.interest,a=e.callback,s={};this.isNotNull(t)&&(s.occupation=t),this.isNotNull(n)&&(s.marriage=n),this.isNotNull(c)&&(s.interest=c),this.saveData("/user/ext/info",s,(function(e){a&&a()}))},saveData:function(n,c,a){var s=this;t.request().post("/sns"+n).header({uuid:t.$uuidV2,token:t.$user.token}).send(e({},c,{channelId:t.channelId})).host("api").end().then((function(e){try{var t=e.body;t.ret<0||!t.data?s.toast(t.msg||(t.msg?"操作失败, code "+t.msg:"操作失败")):a(t)}catch(e){console.log(e)}})).catch(this.handleError.bind(this))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userinfo/interests.js'});require("pages/usersys/userinfo/interests.js");