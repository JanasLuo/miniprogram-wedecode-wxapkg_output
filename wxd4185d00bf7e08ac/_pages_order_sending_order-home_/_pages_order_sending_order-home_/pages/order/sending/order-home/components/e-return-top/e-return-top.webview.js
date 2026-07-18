$gwx24_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_11 || [];
function gz$gwx24_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([3,'eb-container'])
Z([3,'eb-title'])
Z([[12],[[6],[[7],[3,'utils']],[3,'convertedText']],[[5],[[6],[[7],[3,'bannerInfo']],[3,'mainTitle']]]])
Z([3,'eb-sub-title'])
Z([[12],[[6],[[7],[3,'utils']],[3,'convertedText']],[[5],[[6],[[7],[3,'bannerInfo']],[3,'subTitle']]]])
Z([[6],[[7],[3,'bannerInfo']],[3,'buttonText']])
Z([3,'eb-button'])
Z([a,[3,'background-image:url('],[[7],[3,'imageCDNPath']],[3,'eb-return-top-banner-btn.png)']])
Z([a,[3,' '],[[6],[[7],[3,'bannerInfo']],[3,'buttonText']],[3,' ']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'bannerInfo']],[3,'expTimestamp']]]])
Z([3,'eb-count-down'])
Z([3,' 倒计时 '])
Z([3,'handleOverTime'])
Z([[6],[[7],[3,'bannerInfo']],[3,'expTimestamp']])
Z([3,'e-return-banner'])
Z([[6],[[7],[3,'COUNT_DOWN_TYPE']],[3,'TYPE_DHMS']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_11=true;
var x=['./pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_11_1()
var oVQ=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var tYQ=_n('view')
_rz(z,tYQ,'class',2,e,s,gg)
var eZQ=_n('rich-text')
_rz(z,eZQ,'nodes',3,e,s,gg)
_(tYQ,eZQ)
_(oVQ,tYQ)
var b1Q=_n('view')
_rz(z,b1Q,'class',4,e,s,gg)
var o2Q=_n('rich-text')
_rz(z,o2Q,'nodes',5,e,s,gg)
_(b1Q,o2Q)
_(oVQ,b1Q)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,6,e,s,gg)){lWQ.wxVkey=1
var x3Q=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var o4Q=_oz(z,9,e,s,gg)
_(x3Q,o4Q)
_(lWQ,x3Q)
}
var aXQ=_v()
_(oVQ,aXQ)
if(_oz(z,10,e,s,gg)){aXQ.wxVkey=1
var f5Q=_n('view')
_rz(z,f5Q,'class',11,e,s,gg)
var c6Q=_n('view')
var h7Q=_oz(z,12,e,s,gg)
_(c6Q,h7Q)
var o8Q=_mz(z,'count-down',['bind:overtime',13,'endTime',1,'theme',2,'type',3],[],e,s,gg)
_(c6Q,o8Q)
_(f5Q,c6Q)
_(aXQ,f5Q)
}
lWQ.wxXCkey=1
aXQ.wxXCkey=1
aXQ.wxXCkey=3
_(r,oVQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'] = [$gwx24_XC_11, './pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'];else __wxAppCode__['pages/order/sending/order-home/components/e-return-top/e-return-top.wxml'] = $gwx24_XC_11( './pages/order/sending/order-home/components/e-return-top/e-return-top.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/order/sending/order-home/components/e-return-top/e-return-top.wxss'] = setCssToHead([".",[1],"eb-container{box-sizing:border-box;height:100%;left:0;padding:",[0,16]," ",[0,60],";position:absolute;top:0;width:100%;z-index:1}\n.",[1],"eb-container .",[1],"eb-title{-webkit-align-items:center;align-items:center;color:#511010;display:-webkit-flex;display:flex;font-family:Fang-Hei;font-size:",[0,52],";font-weight:400;height:",[0,116],";letter-spacing:",[0,3],";-webkit-transform:skew(-6deg);transform:skew(-6deg)}\n.",[1],"eb-container .",[1],"eb-title .",[1],"text-sm{font-size:",[0,40],";font-weight:400;letter-spacing:",[0,2],"}\n.",[1],"eb-container .",[1],"eb-title .",[1],"active{-webkit-text-fill-color:transparent;background:linear-gradient(179.7deg,#ff006b 24.67%,#ffb21b 77.78%);background-clip:text;-webkit-background-clip:text;display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:",[0,90],";font-weight:600;padding:0 ",[0,4],";position:relative;top:",[0,14],"}\n.",[1],"eb-container .",[1],"eb-title .",[1],"first-num{padding-left:0}\n.",[1],"eb-container .",[1],"eb-sub-title{color:#511010;font-family:PingFang SC;font-size:",[0,28],";font-weight:500;letter-spacing:",[0,1],";line-height:",[0,40],";margin-top:",[0,-10],"}\n.",[1],"eb-container .",[1],"eb-sub-title .",[1],"active{color:#e83a34}\n.",[1],"eb-container .",[1],"eb-button{background-position:50%;background-repeat:no-repeat;background-size:cover;font-family:Noto Sans SC;font-size:",[0,24],";font-weight:500;height:",[0,44],";margin-top:",[0,11],";padding-left:",[0,23],";width:",[0,150],"}\n.",[1],"eb-container .",[1],"eb-button,.",[1],"eb-container .",[1],"eb-count-down{-webkit-align-items:center;align-items:center;box-sizing:border-box;color:#fff;display:-webkit-flex;display:flex}\n.",[1],"eb-container .",[1],"eb-count-down{background:#e76c4f;border-radius:",[0,30],";font-family:Arial,Helvetica,sans-serif;font-size:",[0,22],";height:",[0,32],";-webkit-justify-content:center;justify-content:center;padding:0 ",[0,9]," 0 ",[0,14],";position:absolute;right:",[0,36],";top:",[0,38],"}\n",],undefined,{path:"./pages/order/sending/order-home/components/e-return-top/e-return-top.wxss"});
}