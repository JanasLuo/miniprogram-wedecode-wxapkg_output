$gwx10_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_66 || [];
function gz$gwx10_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isClose']])
Z([3,'closeClick'])
Z([3,'layer__mask'])
Z(z[0])
Z([[7],[3,'animationData']])
Z([3,'gift__box bottom--positon'])
Z([3,'gift__main'])
Z([3,'gift__scroll'])
Z([1,true])
Z([3,'gift__list'])
Z([[7],[3,'giftList']])
Z([3,'index'])
Z([3,'itemClick'])
Z([a,[3,'gift__item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'gift__item--active'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'gift__image__box'])
Z([a,[3,'gift__image '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'expireTime']],[1,'gift__item--disabled'],[1,'']]])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'pic']])
Z([[6],[[7],[3,'item']],[3,'countFormat']])
Z([3,'gift__time'])
Z([a,[[6],[[7],[3,'item']],[3,'countFormat']]])
Z([a,[3,'gift__title '],z[16][2]])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'gift__send'])
Z([3,'gift__desc'])
Z([3,'发送礼物，主播讲解更清楚哦~'])
Z([3,'sendGift'])
Z([a,[3,'gift__btn gift__btn--'],[[2,'>='],[[7],[3,'checkIndex']],[1,0]]])
Z([3,'发送'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_66=true;
var x=['./tool-package/pages/live-room/components/live-gift/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_66_1()
var b7IC=_v()
_(r,b7IC)
if(_oz(z,0,e,s,gg)){b7IC.wxVkey=1
var x9IC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
_(b7IC,x9IC)
}
var o8IC=_v()
_(r,o8IC)
if(_oz(z,3,e,s,gg)){o8IC.wxVkey=1
var o0IC=_mz(z,'view',['animation',4,'class',1],[],e,s,gg)
var fAJC=_n('view')
_rz(z,fAJC,'class',6,e,s,gg)
var cBJC=_mz(z,'scroll-view',['class',7,'scrollY',1],[],e,s,gg)
var hCJC=_n('view')
_rz(z,hCJC,'class',9,e,s,gg)
var oDJC=_v()
_(hCJC,oDJC)
var cEJC=function(lGJC,oFJC,aHJC,gg){
var eJJC=_mz(z,'view',['bindtap',12,'class',1,'data-index',2],[],lGJC,oFJC,gg)
var bKJC=_n('view')
_rz(z,bKJC,'class',15,lGJC,oFJC,gg)
var xMJC=_mz(z,'image',['class',16,'mode',1,'src',2],[],lGJC,oFJC,gg)
_(bKJC,xMJC)
var oLJC=_v()
_(bKJC,oLJC)
if(_oz(z,19,lGJC,oFJC,gg)){oLJC.wxVkey=1
var oNJC=_n('text')
_rz(z,oNJC,'class',20,lGJC,oFJC,gg)
var fOJC=_oz(z,21,lGJC,oFJC,gg)
_(oNJC,fOJC)
_(oLJC,oNJC)
}
oLJC.wxXCkey=1
_(eJJC,bKJC)
var cPJC=_n('view')
_rz(z,cPJC,'class',22,lGJC,oFJC,gg)
var hQJC=_oz(z,23,lGJC,oFJC,gg)
_(cPJC,hQJC)
_(eJJC,cPJC)
_(aHJC,eJJC)
return aHJC
}
oDJC.wxXCkey=2
_2z(z,10,cEJC,e,s,gg,oDJC,'item','index','index')
_(cBJC,hCJC)
_(fAJC,cBJC)
var oRJC=_n('view')
_rz(z,oRJC,'class',24,e,s,gg)
var cSJC=_n('view')
_rz(z,cSJC,'class',25,e,s,gg)
var oTJC=_oz(z,26,e,s,gg)
_(cSJC,oTJC)
_(oRJC,cSJC)
var lUJC=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var aVJC=_oz(z,29,e,s,gg)
_(lUJC,aVJC)
_(oRJC,lUJC)
_(fAJC,oRJC)
_(o0IC,fAJC)
_(o8IC,o0IC)
}
b7IC.wxXCkey=1
o8IC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-gift/index.wxml'] = [$gwx10_XC_66, './tool-package/pages/live-room/components/live-gift/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-gift/index.wxml'] = $gwx10_XC_66( './tool-package/pages/live-room/components/live-gift/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tool-package/pages/live-room/components/live-gift/index.wxss'] = setCssToHead([".",[1],"bottom--positon{-webkit-transform:translateY(100%);transform:translateY(100%)}\n.",[1],"layer__mask{background:rgba(0,0,0,.3);height:100vh;left:0;position:absolute;top:0;width:100vw;z-index:1000}\n.",[1],"gift__box{background:rgba(13,16,21,.98);border-radius:",[0,32]," ",[0,32]," ",[0,0]," ",[0,0],";bottom:0;position:fixed;width:100%;z-index:1001}\n.",[1],"gift__main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:",[0,20]," ",[0,28]," ",[0,88],"}\n.",[1],"gift__scroll{height:",[0,450],"}\n.",[1],"gift__list{grid-row-gap:",[0,18],";display:grid;grid-template-columns:repeat(4,1fr)}\n.",[1],"gift__item{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,168],";-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"gift__item--active{background:#4f535e;border:1px solid #ff8c56;border-radius:8px}\n.",[1],"gift__item--disabled{opacity:.4}\n.",[1],"gift__image,.",[1],"gift__image__box{position:relative}\n.",[1],"gift__image{height:",[0,120],";width:",[0,120],"}\n.",[1],"gift__time{background:#fff;border-radius:",[0,4],";bottom:",[0,20],";color:#111e36;font-size:",[0,20],";font-weight:700;padding:",[0,2]," ",[0,5],";position:absolute;right:",[0,15],"}\n.",[1],"gift__title{color:#fff;font-size:",[0,24],";font-weight:500;padding:",[0,4]," ",[0,0]," ",[0,10],"}\n.",[1],"gift__send{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,40],";width:100%}\n.",[1],"gift__desc{color:#828ca0;font-size:",[0,28],";font-weight:400}\n.",[1],"gift__btn{background:#ff854c;border-radius:",[0,8],";color:#fff;font-size:",[0,24],";padding:",[0,20]," ",[0,52],"}\n.",[1],"gift__btn--false{color:hsla(0,0%,100%,.6)}\n",],undefined,{path:"./tool-package/pages/live-room/components/live-gift/index.wxss"});
}