$gwx57_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_7 || [];
function gz$gwx57_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tpl'])
Z([[7],[3,'tplsArr']])
Z([3,'index'])
Z([[6],[[7],[3,'tpl']],[3,'color']])
Z([[6],[[7],[3,'tpl']],[3,'classname']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_7=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_7_1()
var bGB=_v()
_(r,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_mz(z,'a',['color',3,'customClass',1],[],oJB,xIB,gg)
_(fKB,hMB)
return fKB
}
bGB.wxXCkey=4
_2z(z,1,oHB,e,s,gg,bGB,'tpl','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'] = [$gwx57_XC_7, './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'] = $gwx57_XC_7( './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js";define("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("qvsh",Object.assign({},require("~/v.js").modules,{qvsh:function(e,t,i){i.r(t);var s=i("DXqK");Component({properties:{tip:{type:Object,observer(e){this.showTip(e)}}},data:{expireTime:0,tplsArr:[],remainTime:""},attached(){},created(){this.count=0,this.tid=null},methods:{showTip(e){var t=e.template.split(/(\${\S*})/),i=this.tplsHandle(e,t);this.setData({tplsArr:i,expireTime:e.expireTime}),this.timeRunner()},tplsHandle(e,t){var i=[];return t.forEach((t,s)=>{if(t.indexOf("field")>-1){var r=t.match(/\${(\S*)}/)[1];i.push({color:"general",value:e[r],classname:"general",index:s})}else t.indexOf("expireTime")>-1?i.push({type:"countdown",color:"general",value:"",classname:"countdown",index:s}):i.push({color:"",value:t,classname:"",index:s})}),i},timeRunner(){clearTimeout(this.tid);var e=this.data.expireTime-Date.now();if(e<=0&&this.count>0)return this.count=0,void this.triggerEvent("btnevent","close");this.count+=1;var t=Object(s.c)(e).strData;t.day=+t.day,t.milliseconds="0"+t.hundredMilliseconds;var i=t.hour+":"+t.minute+":"+t.second;t.day&&(i=t.day+"天 "+i),this.setData({remainTime:i});var r=1e3;t.day||(r=50),this.tid=setTimeout(this.timeRunner.bind(this),r)}},detached(){clearTimeout(this.tid),this.tid=null}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js'});require("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js");