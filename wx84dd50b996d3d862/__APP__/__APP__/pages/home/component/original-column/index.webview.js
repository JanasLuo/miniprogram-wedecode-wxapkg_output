$gwx_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_109 || [];
function gz$gwx_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'column-box'])
Z([3,'column-scroll'])
Z([1,true])
Z(z[3])
Z(z[3])
Z([1,false])
Z([3,'column-list'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'columnTap'])
Z([3,'column-item'])
Z([[7],[3,'item']])
Z([3,'column-item_img'])
Z([3,'column-item_icon'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'img']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'subscribestatus']],[1,0]]])
Z([3,'subscribeTap'])
Z([3,'column-item_subscription'])
Z(z[12])
Z([3,'column-item_add'])
Z([3,'https://s.autoimg.cn/miniprogram/miniProgramNew/home/add.png'])
Z([3,'column-item_name'])
Z([a,[[6],[[7],[3,'item']],[3,'displayname']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_109=true;
var x=['./pages/home/component/original-column/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_109_1()
var cZ2C=_v()
_(r,cZ2C)
if(_oz(z,0,e,s,gg)){cZ2C.wxVkey=1
var h12C=_n('view')
_rz(z,h12C,'class',1,e,s,gg)
var o22C=_mz(z,'scroll-view',['class',2,'enhanced',1,'scrollWithAnimation',2,'scrollX',3,'showScrollbar',4],[],e,s,gg)
var c32C=_n('view')
_rz(z,c32C,'class',7,e,s,gg)
var o42C=_v()
_(c32C,o42C)
var l52C=function(t72C,a62C,e82C,gg){
var o02C=_mz(z,'view',['bindtap',10,'class',1,'data-item',2],[],t72C,a62C,gg)
var xA3C=_n('view')
_rz(z,xA3C,'class',13,t72C,a62C,gg)
var fC3C=_mz(z,'image',['class',14,'src',1],[],t72C,a62C,gg)
_(xA3C,fC3C)
var oB3C=_v()
_(xA3C,oB3C)
if(_oz(z,16,t72C,a62C,gg)){oB3C.wxVkey=1
var cD3C=_mz(z,'view',['catchtap',17,'class',1,'data-item',2],[],t72C,a62C,gg)
var hE3C=_mz(z,'image',['class',20,'src',1],[],t72C,a62C,gg)
_(cD3C,hE3C)
_(oB3C,cD3C)
}
oB3C.wxXCkey=1
_(o02C,xA3C)
var oF3C=_n('view')
_rz(z,oF3C,'class',22,t72C,a62C,gg)
var cG3C=_oz(z,23,t72C,a62C,gg)
_(oF3C,cG3C)
_(o02C,oF3C)
_(e82C,o02C)
return e82C
}
o42C.wxXCkey=2
_2z(z,8,l52C,e,s,gg,o42C,'item','index','index')
_(o22C,c32C)
_(h12C,o22C)
_(cZ2C,h12C)
}
cZ2C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/component/original-column/index.wxml'] = [$gwx_XC_109, './pages/home/component/original-column/index.wxml'];else __wxAppCode__['pages/home/component/original-column/index.wxml'] = $gwx_XC_109( './pages/home/component/original-column/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/home/component/original-column/index.wxss'] = setCssToHead([".",[1],"column-box{height:",[0,268],";position:relative;width:100vw}\n.",[1],"column-scroll{height:",[0,268],";width:100%}\n.",[1],"column-list{box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;padding:",[0,24]," ",[0,32],";white-space:nowrap}\n.",[1],"column-item{color:#111e36;font-size:",[0,24],";height:",[0,220],";margin-right:",[0,16],";width:",[0,140],"}\n.",[1],"column-item:last-child{margin-right:0}\n.",[1],"column-item_img{border-radius:",[0,8],";height:",[0,140],";position:relative;width:",[0,140],"}\n.",[1],"column-item_icon{background:#fff;border-radius:",[0,8],";height:100%;width:100%}\n.",[1],"column-item_subscription{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.2);border-bottom-left-radius:",[0,8],";border-top-right-radius:",[0,8],";display:-webkit-flex;display:flex;height:",[0,28],";-webkit-justify-content:center;justify-content:center;position:absolute;right:0;top:0;width:",[0,28],"}\n.",[1],"column-item_add{height:",[0,16],";width:",[0,14],"}\n.",[1],"column-item_name{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;height:",[0,68],";line-height:",[0,34],";margin-top:",[0,12],";overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n",],undefined,{path:"./pages/home/component/original-column/index.wxss"});
}