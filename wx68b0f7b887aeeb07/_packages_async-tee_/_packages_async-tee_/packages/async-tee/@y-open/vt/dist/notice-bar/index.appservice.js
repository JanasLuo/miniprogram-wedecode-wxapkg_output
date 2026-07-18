$gwx62_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_9 || [];
function gz$gwx62_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'_p'])
Z([a,[1,'t-notice-bar'],[3,' '],[[2,'?:'],[[7],[3,'mode']],[1,'t-notice-bar--withicon'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'wrapable']],[1,'t-notice-bar--wrapable'],[1,'']],[3,' '],[[7],[3,'customClass']]])
Z([[8],'tap',[[9],[[8],'en',[1,'onClick']],[[8],'et',[1,'stop']]]])
Z([[6],[[7],[3,'styles']],[3,'root']])
Z([[7],[3,'leftIcon']])
Z([3,'_tic'])
Z([3,'t-notice-bar__left-icon'])
Z(z[5])
Z([3,'16px'])
Z([3,'left-icon'])
Z([[2,'!'],[[7],[3,'text']]])
Z([[2,'==='],[[7],[3,'mode']],[1,'closeable']])
Z(z[6])
Z(z[1])
Z([3,'t-notice-bar__right-icon'])
Z([[8],'tap',[[8],'en',[1,'onClickIcon']]])
Z([3,'cross'])
Z([[2,'==='],[[7],[3,'mode']],[1,'link']])
Z([3,'_t_hn_'])
Z([[7],[3,'url']])
Z([[7],[3,'openType']])
Z(z[6])
Z(z[15])
Z([3,'arrow'])
Z([3,'right-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_9=true;
var x=['./packages/async-tee/@y-open/vt/dist/notice-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_9_1()
var cGC=_v()
_(r,cGC)
if(_oz(z,0,e,s,gg)){cGC.wxVkey=1
var oHC=_mz(z,'view',['catch:tap',1,'class',1,'data-t',2,'style',3],[],e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,5,e,s,gg)){lIC.wxVkey=1
var eLC=_mz(z,'a',['bind:_init',6,'class',1,'name',2,'size',3],[],e,s,gg)
_(lIC,eLC)
}
else{lIC.wxVkey=2
var bMC=_n('slot')
_rz(z,bMC,'name',10,e,s,gg)
_(lIC,bMC)
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,11,e,s,gg)){aJC.wxVkey=1
var oNC=_n('slot')
_(aJC,oNC)
}
var tKC=_v()
_(oHC,tKC)
if(_oz(z,12,e,s,gg)){tKC.wxVkey=1
var xOC=_mz(z,'a',['bind:_init',13,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(tKC,xOC)
}
else if(_oz(z,18,e,s,gg)){tKC.wxVkey=2
var oPC=_mz(z,'view',['bind:tap',19,'data-href',1,'openType',2],[],e,s,gg)
var fQC=_mz(z,'a',['bind:_init',22,'class',1,'name',2],[],e,s,gg)
_(oPC,fQC)
_(tKC,oPC)
}
else{tKC.wxVkey=3
var cRC=_n('slot')
_rz(z,cRC,'name',25,e,s,gg)
_(tKC,cRC)
}
lIC.wxXCkey=1
lIC.wxXCkey=3
aJC.wxXCkey=1
tKC.wxXCkey=1
tKC.wxXCkey=3
tKC.wxXCkey=3
_(cGC,oHC)
}
cGC.wxXCkey=1
cGC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-tee/@y-open/vt/dist/notice-bar/index.wxml'] = [$gwx62_XC_9, './packages/async-tee/@y-open/vt/dist/notice-bar/index.wxml'];else __wxAppCode__['packages/async-tee/@y-open/vt/dist/notice-bar/index.wxml'] = $gwx62_XC_9( './packages/async-tee/@y-open/vt/dist/notice-bar/index.wxml' );
	;__wxRoute = "packages/async-tee/@y-open/vt/dist/notice-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-tee/@y-open/vt/dist/notice-bar/index.js";define("packages/async-tee/@y-open/vt/dist/notice-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("3g5D",Object.assign({},require("~/v.js").modules,{"3g5D":function(t,e,i){i.r(e);var a=i("U1kS"),r=i.n(a),n=i("9ZMt"),s=i("Zqpg"),o=i("m6kV"),l=i("BZkp"),d=Object(o.a)("t-notice-bar"),c={name:"t-notice-bar",options:{multipleSlots:!0},externalClass:["custom-class"],mixins:[Object(s.a)({externalClasses:["custom-class"]}),r.a],props:{text:{type:String,default:""},mode:{type:String,default:""},url:{type:String,default:""},openType:{type:String,default:"navigate"},delay:{type:Number,default:1},speed:{type:Number,default:50},scrollable:{type:Boolean,default:null},leftIcon:{type:String,default:""},color:String,backgroundColor:String,background:String,wrapable:Boolean},data:()=>({show:!0}),computed:{styles(){var{color:t,backgroundColor:e,background:i}=this;return{root:"\n          color: "+t+";\n          background-color: "+e+";\n          background: "+i+"\n        "}},classes(){var{wrapable:t,scrollable:e,id:i}=this;return{wrap:d("wrap",i),content:d("content",i)+" "+(!1!==e||t?"":"t-ellipsis")}},id(){return String(this.$id).replace(".","d")}},watch:{text(){this.init()},speed(){this.init()}},mounted(){this.$nextTick(()=>{this.init()})},created(){this.animation=n.default.$native.createAnimation({timingFunction:"linear"})},destroyed(){this.clearTimer()},methods:{init(){Promise.all([Object(l.f)(this,".t-notice-bar__content--"+this.id),Object(l.f)(this,".t-notice-bar__wrap--"+this.id)]).then(t=>{var[e,i]=t;if(null!=e&&null!=i&&e.width&&i.width){var{speed:a,scrollable:r}=this;if(!0===r||i.width<e.width){var n=e.width/a*1e3;this.wrapWidth=i.width,this.contentWidth=e.width,this.duration=n,this.scroll(!0)}}})},clearTimer(){this.timer&&clearTimeout(this.timer),this.timer=null},scroll(t){this.clearTimer();var{duration:e}=this,i=t?1e3*this.delay:0;this.animation.translateX(t?0:this.wrapWidth).step({duration:0}),this.setData({animationData:this.animation.export()}),setTimeout(()=>{this.animation.translateX(-this.contentWidth).step({duration:e,delay:i}),this.setData({animationData:this.animation.export()})},1e3/30),this.timer=setTimeout(()=>{this.scroll()},this.duration+i)},onClickIcon(t){"closeable"===this.mode&&(this.timer&&clearTimeout(this.timer),this.timer=null,this.show=!1,this.$emit("close",t))},onClick(t){this.$emit("click",t,{bubbles:!0,composed:!0})}},ud:!0};e.default=n.default.component(c)},U1kS:function(t,e,i){var a=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(e,"__esModule",{value:!0});var r=a(i("9ZMt"));e.default={methods:{_t_hn_(t){r.default.navigate({url:t.currentTarget.dataset.href,type:"navigateTo"})}}}}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-tee/@y-open/vt/dist/notice-bar/index.js'});require("packages/async-tee/@y-open/vt/dist/notice-bar/index.js");