$gwx57_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_18 || [];
function gz$gwx57_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isClosed']]],[[7],[3,'info']]],[[2,'!'],[[7],[3,'isChannels']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_18=true;
var x=['./packages/async-minor/components/flow-entrance/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_18_1()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.wxml'] = [$gwx57_XC_18, './packages/async-minor/components/flow-entrance/icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.wxml'] = $gwx57_XC_18( './packages/async-minor/components/flow-entrance/icon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/flow-entrance/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/flow-entrance/icon/index.js";define("packages/async-minor/components/flow-entrance/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wuan",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{wuan:function(e,t,a){a.r(t);var s=a("zwWb"),l=a("lOyf"),i=a("gNlG"),o=a("Eagg"),r=a("AYYc"),c=a("rGNL"),n=getApp(),h=Object(l.a)();Component({properties:{bizName:String,closeable:Boolean},behaviors:[i.a,c.a],data:{info:null,hidden:!1,isClosed:!0,closeKey:"",isIphoneX:h,iconStyle:"",componentName:"flow_entrance_icon",isChannels:Object(o.b)()},attached(){Object(o.b)()||(this.scrollTop=0,this.cpmputedStatus(),this.getInfo(),this.pageKey=this.setPageScrollControlSubscribe(this.scrollHandler,this))},methods:{scrollHandler(e){this.__handleScroll||(this.__handleScroll=Object(s.a)(this.handleScroll,300)),this.__handleScroll(e)},handleScroll(e){var{scrollTop:t}=e,{isClosed:a,hidden:s}=this.data;if(!a){var l=t-this.scrollTop,i=s;t<=0&&(i=!1),l<0?i=!1:l>50&&(i=!0),this.scrollTop=t,i!==s&&this.setData({hidden:i})}},cpmputedStatus(){var{bizName:e,closeable:t}=this.data,a="FLOW_ICON_CLOSED_"+e+"_"+n.getKdtId(),s=!1;t&&(s=!!wx.getStorageSync(a));this.setData({isClosed:s,closeKey:a})},getInfo(){var{bizName:e}=this.data;Object(r.a)({bizName:e,kdtId:n.getKdtId()}).then(e=>{var{open:t=!1,info:a=null}=e,s=t&&a?a:null;if(s){var{iconStyle:l=""}=s;this.setData({info:s,iconStyle:l}),this.traggerLogger("view","flow_entrance_icon_view","流量入口图标曝光")}})},handleClose(){var{closeKey:e,closeable:t}=this.data;t&&wx.setStorage({key:e,data:1}),this.setData({isClosed:!0})},traggerClickLogger(){this.traggerLogger("click","flow_entrance_icon_click","流量入口图标点击")}}})},zwWb:function(e,t,a){var s=a("Ix7h");t.a=s.a}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/flow-entrance/icon/index.js'});require("packages/async-minor/components/flow-entrance/icon/index.js");