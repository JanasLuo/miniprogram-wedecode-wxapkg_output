$gwx3_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_26 || [];
function gz$gwx3_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'sub-drawer'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_26=true;
var x=['./sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_26_1()
var o0I=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'visible',1],[],e,s,gg)
var xAJ=_n('appear')
_(o0I,xAJ)
_(r,o0I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'] = [$gwx3_XC_26, './sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'] = $gwx3_XC_26( './sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/subscribe-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js";define("sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6187],{"57ke":function(t,e,i){var s=i("3+UJ"),o=i("m7Ni");Component({properties:{visible:{type:Boolean,value:!1},isFriend:{type:Boolean,value:!1}},data:{show:!1,renderText:{title:"",subTitle:"",buttonText:""}},observers:{visible:function(t){this.setData({show:t})},isFriend:function(t){t?this.setData({renderText:{title:"是否订阅群货架",subTitle:"每天11点为你推送群内上新宝贝",buttonText:"确认订阅"}}):this.setData({renderText:{title:"添加服务官才能订阅群货架哦",subTitle:"每天11点为你推送群内上新宝贝",buttonText:"添加服务官"}})}},methods:{onSubButtonTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.subscribe_status_clk",{status:this.properties.isFriend?0:1}),"添加服务官"===this.data.renderText.buttonText&&(0,s.hD)(o.JV.addServiceOfficer),this.triggerEvent("onSubButtonTap")},onClose:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.subscribe_status_clk",{status:2}),this.setData({show:!1})}}})}},function(t){t.O(0,[9986,2993],(function(){return"57ke",t(t.s="57ke")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js'});require("sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js");