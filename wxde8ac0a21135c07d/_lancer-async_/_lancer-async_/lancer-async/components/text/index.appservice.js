$gwx14_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_70 || [];
function gz$gwx14_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jump'])
Z([a,[3,'_div component-text '],[[2,'&&'],[[7],[3,'selected']],[1,'section-selected']]])
Z([a,[3,' '],[[2,'+'],[[2,'+'],[1,'padding:'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'/'],[[6],[[7],[3,'layout']],[3,'margin']],[1,2]],[1,'rpx ']],[[6],[[7],[3,'layout']],[3,'margin']]],[1,'rpx']]],[1,';']]])
Z([[2,'==='],[[7],[3,'isShare']],[1,'share']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_70=true;
var x=['./lancer-async/components/text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_70_1()
var aZV=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var t1V=_v()
_(aZV,t1V)
if(_oz(z,3,e,s,gg)){t1V.wxVkey=1
var e2V=_n('slot')
_(t1V,e2V)
}
else{t1V.wxVkey=2
var b3V=_n('slot')
_(t1V,b3V)
}
t1V.wxXCkey=1
_(r,aZV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/text/index.wxml'] = [$gwx14_XC_70, './lancer-async/components/text/index.wxml'];else __wxAppCode__['lancer-async/components/text/index.wxml'] = $gwx14_XC_70( './lancer-async/components/text/index.wxml' );
	;__wxRoute = "lancer-async/components/text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/text/index.js";define("lancer-async/components/text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../@babel/runtime/helpers/typeof"),r=require("../../utils/utils.js"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{selected:{type:Boolean,value:!1},anchor:{type:String},text:{type:String,observer:function(t){this.setData({keepWrapText:t?t.replace(/\n/g,"<br>"):""})}},link:String,linkL:Object,lancer:Object,styles:{type:Object,value:{color:"#666",fontsize:30,lineheight:30,textalign:"center",padding:30,left:0,top:0},observer:function(t){this.setData({textStyle:"padding:"+t.padding+"rpx;color:"+t.color+";line-height:"+t.lineheight+"rpx;font-size:"+t.fontsize+"rpx;left:"+t.left+"rpx;top:"+t.top+"rpx;text-align:"+t.textalign+";"})}},layout:{type:Object,value:{background:"#f5f5f5",borderwidth:1,bordercolor:"#000",borderradius:0,margin:30},observer:function(t){this.setData({textWrapStyle:"background:"+t.background+";border:"+t.borderwidth+"rpx solid "+t.bordercolor+";border-radius:"+t.borderradius+"rpx;"})}}},data:{isShare:"",keepWrapText:"",textWrapStyle:"",textStyle:""},attached:function(){var t=this.data.lancer;if(this.listen=this.listenJump.bind(this),t.event.on("jump2AnchorPoint",this.listen),this.data.link&&"{"===this.data.link[0]){var r=null;try{r=JSON.parse(this.data.link)}catch(t){}r&&"share"===r.event&&"object"===e(r.props)&&this.setData({isShare:r.event})}},detached:function(){this.data.lancer.event.off("jump2AnchorPoint",this.listen)},methods:{jump:function(){var t=(0,r.getJumpUrl)(this.data.link,this.data.linkL);(0,r.handleJump)(t,this.data.lancer)},jump2Anchor:function(e){var r=this.createSelectorQuery(),a=".anchor-".concat(this.data.anchor);r.select(a).boundingClientRect(),r.selectViewport().scrollOffset(),r.exec((function(r){var a=t(r,2),n=a[0],o=a[1],l=n&&n.height||0,s=n&&n.top||0,c=o&&o.scrollTop||0;i.pageScrollTo({scrollTop:c+s-l/2-e})}))},listenJump:function(t){var e=t.href,r=t.offsetTop;e===this.data.anchor&&this.jump2Anchor(r||0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/text/index.js'});require("lancer-async/components/text/index.js");