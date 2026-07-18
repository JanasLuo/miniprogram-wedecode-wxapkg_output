$gwx87_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_9 || [];
function gz$gwx87_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_9=true;
var x=['./fup-cashback/com-divide-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_9_1()
var cZB=_v()
_(r,cZB)
if(_oz(z,0,e,s,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-success/index.wxml'] = [$gwx87_XC_9, './fup-cashback/com-divide-success/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-success/index.wxml'] = $gwx87_XC_9( './fup-cashback/com-divide-success/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-success/index.js";define("fup-cashback/com-divide-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-lx/index").lx;Component({properties:{visible:{type:Boolean,value:!1},info:{type:Object,value:{}},status:{type:String,default:""}},data:{btnName:"知道了",tip:"奖励已自动发放至美团币账户，可在笔笔返右上⻆“奖励明细”中查看，其余场次瓜分结果，可点击活动卡片中的瓜分记录”进行查看",desc:"",canJoin:!1},observers:{visible:function(t){t&&this.handleMV()},"visible, info, status":function(t,e,n){if(t&&e){var i="知道了",s="un-join"===n;s&&(i="参加下一场"),this.setData({canJoin:s,btnName:i,desc:(e.desc||"").replace(/\//g,"-")})}}},methods:{handleMV:function(){var e=this.data,n=e.visible,i=e.btnName;n&&t.mv("b_fup_wkbayve9_mv",{button_name:i,popup_type:"success"},{cid:"c_fup_t2jliton"})},onConfirm:function(){t.mc("b_fup_wkbayve9_mc",{button_name:this.data.btnName,popup_type:"success"},{cid:"c_fup_t2jliton"}),this.triggerEvent(this.data.canJoin?"join":"close")},onClose:function(){this.triggerEvent("close")}},pageLifetimes:{show:function(){this.handleMV()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-success/index.js'});require("fup-cashback/com-divide-success/index.js");