$gwx37_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_5 || [];
function gz$gwx37_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'animateData']],[3,'animationUrl']],[[2,'!'],[[7],[3,'hideAnimation']]]],[[7],[3,'showAnimation']]])
Z([[7],[3,'animationConfig']])
Z([3,'animationClick'])
Z([a,[3,'full-animation '],[[2,'?:'],[[2,'==='],[[7],[3,'uiStyle']],[1,'pendant']],[1,'pendant'],[1,'']]])
Z([a,[3,'top: '],[[7],[3,'topHeight']],[3,'px;']])
Z([3,'bindImageError'])
Z([3,'image'])
Z([[6],[[7],[3,'animateData']],[3,'animationUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_5=true;
var x=['./mobikeDynamic/components/common/full-animation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_5_1()
var tCD=_v()
_(r,tCD)
if(_oz(z,0,e,s,gg)){tCD.wxVkey=1
var eDD=_mz(z,'view',['animation',1,'bindtap',1,'class',2,'style',3],[],e,s,gg)
var bED=_mz(z,'image',['binderror',5,'class',1,'src',2],[],e,s,gg)
_(eDD,bED)
_(tCD,eDD)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/components/common/full-animation/index.wxml'] = [$gwx37_XC_5, './mobikeDynamic/components/common/full-animation/index.wxml'];else __wxAppCode__['mobikeDynamic/components/common/full-animation/index.wxml'] = $gwx37_XC_5( './mobikeDynamic/components/common/full-animation/index.wxml' );
	;__wxRoute = "mobikeDynamic/components/common/full-animation/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/components/common/full-animation/index.js";define("mobikeDynamic/components/common/full-animation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,t=require("../../../utils/main");require("../../../app"),(0,t.MComponent)({properties:{animateData:{type:Object,observer:function(i){var e,a,n,o,r=this,m=1===(0,t.getHornParams)("closeFullAnimation");t.is.empty(i)||this.data.hideAnimation||m||(e=Number(i.delayTime)||0,a=i.startPoint||{},n=i.endPoint||{},o=i.bezierParam||[],setTimeout((function(){r.setData({showAnimation:!0}),setTimeout((function(){r.fullAnimationReport("moduleView","b_mobaidanche_mr9mfyyh_mv"),r.drawQuadraticBezierCurve(a,n,o)}),e),setTimeout((function(){r.setData({hideAnimation:!0})}),e+2e3)}),1e3))}},topHeight:String|Number,uiStyle:String,pageState:Number|String,businessId:Number|String},data:{animationConfig:{},hideAnimation:!1,showAnimation:!1},attached:function(){},methods:{bindImageError:function(i){var e,a;this.setData({hideAnimation:!0}),a=(null==i||null===(e=i.detail)||void 0===e?void 0:e.errMsg)||"",(0,t.owlCustomReport)("load-image-error",{type:"full-animation",errMsg:a})},animationClick:function(){this.fullAnimationReport("moduleClick","b_mobaidanche_mr9mfyyh_mc")},drawQuadraticBezierCurve:function(){var e,a,n,o,r,m,s,c,d,h,u,l,p,_,b,g,f=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},A=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},y=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];if(t.is.empty(A)||4!==y.length)return this.setData({hideAnimation:!0}),!1;for(e=i.createAnimation({duration:10,timingFunction:"linear",transformOrigin:"center"}),a=(null==f?void 0:f.x)||0,n=(null==f?void 0:f.y)||0,o=A.x,r=A.y,m=o*y[0],s=n*y[1],c=o*y[2],d=n*y[3],h=[],u=0;u<=1;u+=.05)l=Math.pow(1-u,3)*a+3*Math.pow(1-u,2)*u*m+3*(1-u)*Math.pow(u,2)*c+Math.pow(u,3)*o,p=Math.pow(1-u,3)*n+3*Math.pow(1-u,2)*u*s+3*(1-u)*Math.pow(u,2)*d+Math.pow(u,3)*r,_=1-u>0?1-u:0,h.push({x:l,y:p,scale:_});for(b=0;b<h.length;b++)g=h[b],b===h.length-1?e.opacity(0).step():e.translate(g.x,g.y).scale(g.scale).step({duration:10});this.setData({animationConfig:e.export()})},fullAnimationReport:function(i,e){var a,n,o;if(i){switch(a=this.properties.animateData||{},n=6===this.properties.businessId,o="c_mobaidanche_MAIN_PAGE",this.properties.pageState){case"bigMap":case 2:o=n?"c_mobaidanche_SPOCK_UNLOCK_PAGE":"c_mobaidanche_lm78ryqp";break;case"riding":case 3:o=n?"c_mobaidanche_SPOCK_RIDING_PAGE":"c_mobaidanche_CUSTOMER_RIDING_PAGE";break;case"order":case 4:o=n?"c_mobaidanche_SPOCK_ORDER_PAGE":"c_mobaidanche_BIKE_ORDER_PAGE"}t.lx[i](e,{medal_id:a.medalId},{cid:o})}}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/components/common/full-animation/index.js'});require("mobikeDynamic/components/common/full-animation/index.js");