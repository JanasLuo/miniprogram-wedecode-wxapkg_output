$gwx14_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_81 || [];
function gz$gwx14_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'prompt']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_81=true;
var x=['./pages/showsubs/openGlory/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_81_1()
var x53=e_[x[0]].j
var o63=_v()
_(r,o63)
if(_oz(z,0,e,s,gg)){o63.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
o63.wxXCkey=1
x53.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/openGlory/index.wxml'] = [$gwx14_XC_81, './pages/showsubs/openGlory/index.wxml'];else __wxAppCode__['pages/showsubs/openGlory/index.wxml'] = $gwx14_XC_81( './pages/showsubs/openGlory/index.wxml' );
	;__wxRoute = "pages/showsubs/openGlory/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/openGlory/index.js";define("pages/showsubs/openGlory/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{isPC:!1,prompt:{show:!1,content:"",type:"",btnText:""},LOLUrl:"",performanceId:0,images:{bg:"https://p0.meituan.net/myvideodistribute/66759268b6aa274d0d773923ee366c80349462.jpg",logo:"https://p0.meituan.net/myvideodistribute/23a16088f090c9a27e0738086154249e2821.png",button:"https://p1.meituan.net/myvideodistribute/4cbee2509102909d9a49172e1f0c031927544.png",modalBg:"https://p0.meituan.net/myvideodistribute/94292d0a1a669b1bd7e5e4c531d2081f118483.png",modalBtn:"https://p1.meituan.net/myvideodistribute/2f74e20f12cec0b8f1ace1ffe3c0cef213521.png"},lionData:"",queryParms:""},onLoad:function(t){this.queryParms=t},onShow:function(){this.getActivity()},getActivity:function(){var e=this,n=(t.$user||{}).token;return t.request().get("/maoyansh/myshow/ajax/config/maoyan-show-m-web.frontEnd.config.kplActivity").query({sellChannel:7,token:n}).end().then((function(t){return t.body})).then((function(t){var n=t.data;200===t.code&&n?e.lionData=n:wx.showToast({title:msg,icon:"none"})}))},toCheckPermission:function(){var e=this,n=JSON.parse(this.lionData),o={};for(var a in n){var i=n[a];o[a]=this.queryParms[i]}t.request().post("/maoyansh/myshow/ajax/event/qualification/validate").header({"content-type":"application/json",token:t.$user.token}).query({token:t.$user.token}).send(o).end().then((function(t){var n=t.body,o=n.data,a=n.code,i=n.msg;if(200===a&&o){var r=e.data.prompt;r.show,r.btnText,r.content,r.type,e.setData({prompt:{show:!0,btnText:"去购买",content:o.tips?o.tips:i||"校验成功，请购买",type:"passVerify"}}),e.performanceId=o.projectId}else if(1406===a||14063===a){e.performanceId=o.projectId;var s=e.data.prompt;s.show,s.btnText,s.content,s.type,1406===a&&e.setData({prompt:{show:!0,btnText:"确认",content:i||"请先校验游戏账号资格再购买喔",type:"failedVerify"}}),14063===a&&e.setData({prompt:{show:!0,btnText:"确认",content:i||"该猫眼账号已被其他游戏账号绑定，请更换猫眼账号",type:"relogin"}})}else wx.showToast({title:i,icon:"none"})})).catch((function(t){e.page.reportError(t),t.reported=!0}))},onPromptConfirm:function(){var t=this.data.prompt,e=(t.show,t.type);this.setData({prompt:{show:!1}}),"passVerify"===e&&wx.redirectTo({url:"/pages/show/detail/index?id="+this.performanceId}),"failedVerify"!==e&&"relogin"!==e||wx.navigateBackMiniProgram({fail:function(){wx.showToast({title:"跳转失败",icon:"none"})}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/openGlory/index.js'});require("pages/showsubs/openGlory/index.js");