$gwx2_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_8 || [];
function gz$gwx2_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'address-box '],[[2,'?:'],[[2,'!'],[[7],[3,'productid']]],[1,'address-noproduct'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'prizedUser']],[3,'length']],[1,0]])
Z([[7],[3,'productid']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_8=true;
var x=['./activity-package/business/components/failed-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_8_1()
var x5=_n('view')
_rz(z,x5,'class',0,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,1,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/failed-box/index.wxml'] = [$gwx2_XC_8, './activity-package/business/components/failed-box/index.wxml'];else __wxAppCode__['activity-package/business/components/failed-box/index.wxml'] = $gwx2_XC_8( './activity-package/business/components/failed-box/index.wxml' );
	;__wxRoute = "activity-package/business/components/failed-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/failed-box/index.js";define("activity-package/business/components/failed-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp().AH_STAT;Component({properties:{goodsName:{type:String,value:""},prizedUser:{type:Array,value:[]},productid:{type:String,value:""},activityId:{type:String,value:""}},data:{},methods:{closeClick:function(){this.triggerEvent("close")},btnTap:function(){t.Event.stat("evt","click","wx_lo_activ_lose_window_more_click",{activityId:this.data.activityId}),wx.navigateTo({url:"/activity-package/business/list/index"})},receiveTap:function(){t.Event.stat("evt","click","wx_lo_activ_lose_window_get_click",{activityId:this.data.activityId}),wx.navigateTo({url:"/activity-package/business/goods-virtual/index?productId=".concat(this.data.productid,"&activityId=").concat(this.data.activityId)})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/failed-box/index.js'});require("activity-package/business/components/failed-box/index.js");