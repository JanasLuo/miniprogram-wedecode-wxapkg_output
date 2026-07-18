$gwx27_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_9 || [];
function gz$gwx27_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gift-thank-mongo'])
Z([3,'gift-thank-dialog'])
Z([3,'close-box'])
Z([3,'onClose'])
Z([3,'close-icon'])
Z([[7],[3,'closeIconUrl']])
Z([3,'board'])
Z([3,'title'])
Z([3,'惊喜送达服务'])
Z([3,'desc'])
Z([3,'顺丰会以短信的方式把你的感谢带给对方'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[12])
Z([3,'onGiftMsgSelect'])
Z([3,'label-section'])
Z([[7],[3,'idx']])
Z([a,[3,'tks-label '],[[2,'?:'],[[2,'==='],[[7],[3,'idx']],[[7],[3,'activeIndex']]],[1,'label-active'],[1,'']]])
Z([a,[[7],[3,'item']]])
Z([[2,'==='],[[7],[3,'idx']],[[7],[3,'activeIndex']]])
Z([3,'checkbox-icon'])
Z([[7],[3,'checkboxUrl']])
Z(z[21])
Z([3,'onConfirm'])
Z([3,'tks-confirm'])
Z([3,'感谢TA'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_9=true;
var x=['./pages/query/order-detail/components/gift-thank-mongo/gift-thank-mongo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_9_1()
var cIO=_n('view')
_rz(z,cIO,'class',0,e,s,gg)
var oJO=_n('view')
_rz(z,oJO,'class',1,e,s,gg)
var lKO=_n('view')
_rz(z,lKO,'class',2,e,s,gg)
var aLO=_mz(z,'image',['bind:tap',3,'class',1,'src',2],[],e,s,gg)
_(lKO,aLO)
_(oJO,lKO)
var tMO=_n('view')
_rz(z,tMO,'class',6,e,s,gg)
var eNO=_n('label')
_rz(z,eNO,'class',7,e,s,gg)
var bOO=_oz(z,8,e,s,gg)
_(eNO,bOO)
_(tMO,eNO)
var oPO=_n('label')
_rz(z,oPO,'class',9,e,s,gg)
var xQO=_oz(z,10,e,s,gg)
_(oPO,xQO)
_(tMO,oPO)
var oRO=_v()
_(tMO,oRO)
var fSO=function(hUO,cTO,oVO,gg){
var oXO=_mz(z,'view',['bind:tap',15,'class',1,'data-index',2],[],hUO,cTO,gg)
var aZO=_n('label')
_rz(z,aZO,'class',18,hUO,cTO,gg)
var t1O=_oz(z,19,hUO,cTO,gg)
_(aZO,t1O)
_(oXO,aZO)
var lYO=_v()
_(oXO,lYO)
if(_oz(z,20,hUO,cTO,gg)){lYO.wxVkey=1
var e2O=_mz(z,'image',['class',21,'src',1],[],hUO,cTO,gg)
_(lYO,e2O)
}
else{lYO.wxVkey=2
var b3O=_n('view')
_rz(z,b3O,'class',23,hUO,cTO,gg)
_(lYO,b3O)
}
lYO.wxXCkey=1
_(oVO,oXO)
return oVO
}
oRO.wxXCkey=2
_2z(z,13,fSO,e,s,gg,oRO,'item','idx','item')
var o4O=_mz(z,'view',['bind:tap',24,'class',1],[],e,s,gg)
var x5O=_oz(z,26,e,s,gg)
_(o4O,x5O)
_(tMO,o4O)
_(oJO,tMO)
_(cIO,oJO)
_(r,cIO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_9";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/components/gift-thank-mongo/gift-thank-mongo.wxml'] = [$gwx27_XC_9, './pages/query/order-detail/components/gift-thank-mongo/gift-thank-mongo.wxml'];else __wxAppCode__['pages/query/order-detail/components/gift-thank-mongo/gift-thank-mongo.wxml'] = $gwx27_XC_9( './pages/query/order-detail/components/gift-thank-mongo/gift-thank-mongo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/query/order-detail/components/gift-thank-mongo/gift-thank-mongo.wxss'] = setCssToHead([".",[1],"gift-thank-mongo{background-color:rgba(0,0,0,.9);bottom:0;box-sizing:border-box;left:0;padding-left:",[0,45],";padding-right:",[0,45],";position:absolute;right:0;top:0;z-index:19}\n.",[1],"gift-thank-mongo .",[1],"gift-thank-dialog{position:relative;width:100%}\n.",[1],"gift-thank-mongo .",[1],"close-icon{height:",[0,48],";width:",[0,48],"}\n.",[1],"gift-thank-mongo .",[1],"close-box{-webkit-justify-content:flex-end;justify-content:flex-end;margin-top:",[0,130],"}\n.",[1],"gift-thank-mongo .",[1],"board,.",[1],"gift-thank-mongo .",[1],"close-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;width:100%}\n.",[1],"gift-thank-mongo .",[1],"board{background:linear-gradient(180deg,#fff9f3,#fff3dc);border:",[0,12]," solid;border-image:linear-gradient(180deg,#f88647,#fddebb) 1;border-radius:",[0,26],";box-sizing:border-box;-webkit-clip-path:inset(0 round ",[0,15],");clip-path:inset(0 round ",[0,15],");-webkit-flex-direction:column;flex-direction:column;margin-left:auto;margin-right:auto;margin-top:",[0,42],";min-height:",[0,200],"}\n.",[1],"gift-thank-mongo .",[1],"title{background:linear-gradient(87.94deg,#854325 2.72%,#401d0c 96.64%),#333;background-clip:text;-webkit-background-clip:text;color:transparent;font-size:",[0,36],";font-weight:700;padding-top:",[0,55],"}\n.",[1],"gift-thank-mongo .",[1],"desc{color:#666;font-size:",[0,24],";font-weight:400;padding-bottom:",[0,32],";padding-top:",[0,24],"}\n.",[1],"gift-thank-mongo .",[1],"label-section{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:",[0,16],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,20],";padding:",[0,28]," ",[0,40],";width:",[0,560],"}\n.",[1],"gift-thank-mongo .",[1],"checkbox-icon{height:",[0,40],";width:",[0,40],"}\n.",[1],"gift-thank-mongo .",[1],"tks-label{color:#333;font-size:",[0,30],";font-weight:400}\n.",[1],"gift-thank-mongo .",[1],"label-active{color:#ff3a3a}\n.",[1],"gift-thank-mongo .",[1],"tks-confirm{-webkit-align-items:center;align-items:center;background:linear-gradient(1turn,#edb696,#fce2c7);border-radius:",[0,100],";box-sizing:border-box;color:#622c0e;display:-webkit-flex;display:flex;font-size:",[0,34],";font-weight:600;height:",[0,88],";-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,50],";margin-top:",[0,48],";width:",[0,400],"}\n",],undefined,{path:"./pages/query/order-detail/components/gift-thank-mongo/gift-thank-mongo.wxss"});
}