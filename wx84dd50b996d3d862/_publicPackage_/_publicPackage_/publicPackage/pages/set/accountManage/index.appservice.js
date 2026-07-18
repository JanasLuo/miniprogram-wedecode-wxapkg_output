$gwx1_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_23 || [];
function gz$gwx1_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[12],[[7],[3,'rgba']],[[5],[[5],[[5],[[5],[1,255]],[1,255]],[1,255]],[1,0.01]]])
Z(z[0])
Z([3,'账号管理'])
Z([3,'appLogin'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_23=true;
var x=['./publicPackage/pages/set/accountManage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_23_1()
var lGE=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,lGE)
var aHE=_n('app-user-login')
_rz(z,aHE,'id',4,e,s,gg)
_(r,aHE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/set/accountManage/index.wxml'] = [$gwx1_XC_23, './publicPackage/pages/set/accountManage/index.wxml'];else __wxAppCode__['publicPackage/pages/set/accountManage/index.wxml'] = $gwx1_XC_23( './publicPackage/pages/set/accountManage/index.wxml' );
	;__wxRoute = "publicPackage/pages/set/accountManage/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/set/accountManage/index.js";define("publicPackage/pages/set/accountManage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("../../../../utils/debounce.js")),t=o(require("../../../../service/user.js")),n=o(require("../../../../utils/util.js"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{},onLoad:function(e){},logOff:(0,e.default)((function(){wx.navigateTo({url:"/publicPackage/pages/set/logOff/index"})}),300),loginOut:(0,e.default)((function(){var e=this,o=this.selectComponent("#appLogin");wx.showModal({content:"是否退出登录",cancelColor:"#888",cancelText:"否",confirmText:"是",confirmColor:"#266bbf",success:function(a){a.confirm&&(t.default.loginout(),n.default.bindUserInfo(),e.setData({userInfo:{userid:0,avatar:"",nickname:""},userScoreTotal:0},(function(){o.updateUserInfo(),wx.switchTab({url:"/pages/home/index"})})))}}),getApp().ah_stat().Event.stat("evt","click","owner_page_module_click",{module:11})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/set/accountManage/index.js'});require("publicPackage/pages/set/accountManage/index.js");