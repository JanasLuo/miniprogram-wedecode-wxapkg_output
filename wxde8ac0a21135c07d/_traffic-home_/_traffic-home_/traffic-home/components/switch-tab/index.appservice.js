$gwx86_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_3 || [];
function gz$gwx86_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bottomIcons']])
Z([3,'index'])
Z([3,'jumpTab'])
Z([3,'tab-container'])
Z([[7],[3,'item']])
Z([3,'tab-icon'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'iconId']],[[7],[3,'currentId']]],[[6],[[7],[3,'item']],[3,'iconChooseImageUrl']],[[6],[[7],[3,'item']],[3,'iconImageUrl']]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_3=true;
var x=['./traffic-home/components/switch-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_3_1()
var aZ=_v()
_(r,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'view',['bind:tap',2,'class',1,'data-info',2],[],b3,e2,gg)
var f7=_mz(z,'image',['class',5,'src',1],[],b3,e2,gg)
_(o6,f7)
_(o4,o6)
return o4
}
aZ.wxXCkey=4
_2z(z,0,t1,e,s,gg,aZ,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = [$gwx86_XC_3, './traffic-home/components/switch-tab/index.wxml'];else __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = $gwx86_XC_3( './traffic-home/components/switch-tab/index.wxml' );
	;__wxRoute = "traffic-home/components/switch-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/components/switch-tab/index.js";define("traffic-home/components/switch-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../common/route"),a=require("../../common/account"),u=r(require("../../pages/index/lxstat")),o=require("../../common/iphonex"),c=[20001,20002];Component({properties:{bottomIcons:{type:Array,value:[]},currentId:{type:Number,value:20001}},data:{isIPhoneX:o},methods:{jumpTab:(e=n(t().mark((function e(r){var n,o,s,d,p;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(n=r.currentTarget.dataset.info)||n.iconId!==this.data.currentId){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,a.getMtUser)();case 5:if(o=e.sent,!n||!n.isLogin||o.userId){e.next=9;break}return getApp().login(),e.abrupt("return");case 9:n&&n.iconRedirectUrl&&(s=n.iconRedirectUrl.indexOf("?")>-1?"&":"?",d=n.iconRedirectUrl+s+"iconId="+n.iconId,p=c.indexOf(n.iconId)>=0,(0,i.jumpHandler)({jumpUrl:d,redirect:p})),n.iconName&&20001===this.data.currentId&&u.default.bottomClick(n.iconName);case 11:case"end":return e.stop()}}),e,this)}))),function(r){return e.apply(this,arguments)})}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/components/switch-tab/index.js'});require("traffic-home/components/switch-tab/index.js");