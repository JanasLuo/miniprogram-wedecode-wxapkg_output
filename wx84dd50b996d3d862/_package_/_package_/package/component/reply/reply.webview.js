$gwx5_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_4 || [];
function gz$gwx5_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'component-reply'])
Z([3,'close'])
Z([3,'component-reply-bg'])
Z([3,'component-reply-cnt'])
Z([3,'submit'])
Z([3,'component-reply-head'])
Z(z[1])
Z([3,'component-reply-headbtn'])
Z([3,'取消'])
Z([3,'component-reply-headtitle'])
Z([3,'评论'])
Z([3,'bindsubmit'])
Z([a,[3,'component-reply-headbtn '],[[2,'?:'],[[7],[3,'disableSubmit']],[1,'component-reply-disable'],[1,'']]])
Z(z[4])
Z([3,'发送'])
Z([3,'component-reply-scroll'])
Z([3,'post-con-wrap'])
Z([3,'submit2'])
Z([3,'inputtext'])
Z([3,'lineChange'])
Z([3,'post-con'])
Z([[7],[3,'cursorspacing']])
Z([1,true])
Z([[7],[3,'focus']])
Z([3,'490'])
Z([3,'content'])
Z([[7],[3,'rPlaceholder']])
Z([3,'post-con-placeholder'])
Z([1,false])
Z([[7],[3,'txtcontent']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_4=true;
var x=['./package/component/reply/reply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var xWB=_n('view')
_rz(z,xWB,'class',0,e,s,gg)
var oXB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
_(xWB,oXB)
var fYB=_n('view')
_rz(z,fYB,'class',3,e,s,gg)
var cZB=_n('form')
_rz(z,cZB,'bindsubmit',4,e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',5,e,s,gg)
var o2B=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var c3B=_oz(z,8,e,s,gg)
_(o2B,c3B)
_(h1B,o2B)
var o4B=_n('view')
_rz(z,o4B,'class',9,e,s,gg)
var l5B=_oz(z,10,e,s,gg)
_(o4B,l5B)
_(h1B,o4B)
var a6B=_mz(z,'button',['bindtap',11,'class',1,'formType',2],[],e,s,gg)
var t7B=_oz(z,14,e,s,gg)
_(a6B,t7B)
_(h1B,a6B)
_(cZB,h1B)
var e8B=_n('view')
_rz(z,e8B,'class',15,e,s,gg)
var b9B=_n('view')
_rz(z,b9B,'class',16,e,s,gg)
var o0B=_mz(z,'textarea',['bindconfirm',17,'bindinput',1,'bindlinechange',2,'class',3,'cursorSpacing',4,'fixed',5,'focus',6,'maxlength',7,'name',8,'placeholder',9,'placeholderClass',10,'showConfirmBar',11,'value',12],[],e,s,gg)
_(b9B,o0B)
_(e8B,b9B)
_(cZB,e8B)
_(fYB,cZB)
_(xWB,fYB)
_(r,xWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/reply/reply.wxml'] = [$gwx5_XC_4, './package/component/reply/reply.wxml'];else __wxAppCode__['package/component/reply/reply.wxml'] = $gwx5_XC_4( './package/component/reply/reply.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['package/component/reply/reply.wxss'] = setCssToHead([".",[1],"component-reply{position:fixed;z-index:1000}\n.",[1],"component-reply,.",[1],"component-reply-bg{height:100%;left:",[0,0],";top:",[0,0],";width:100%}\n.",[1],"component-reply-bg{background:rgba(0,0,0,.7);position:absolute;z-index:1001}\n.",[1],"component-reply-cnt{background:#fff;border-top-left-radius:",[0,10],";border-top-right-radius:",[0,10],";bottom:",[0,0],";left:",[0,0],";position:fixed;width:100%;z-index:1002}\n.",[1],"reply-origin-wrap{background-color:#eee;color:#555;font-size:",[0,30],";line-height:",[0,37],";padding:",[0,22]," ",[0,30]," ",[0,15],"}\n.",[1],"reply-origin-title{color:#000;font-size:",[0,38],";line-height:",[0,48],";margin-bottom:",[0,10],"}\n.",[1],"post-con-wrap{padding:",[0,40],"}\n.",[1],"post-con{font-size:",[0,30],";height:",[0,250],";line-height:",[0,38],";width:100%}\n.",[1],"post-con-placeholder{color:#7e8da6;font-size:",[0,32],"}\n.",[1],"images-list{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;padding:",[0,15]," 0 ",[0,30]," ",[0,30],"}\n.",[1],"images-image{height:",[0,156],";margin:0 ",[0,22]," ",[0,22]," 0;width:",[0,156],"}\n.",[1],"image-plus{border:1px solid #ccc;box-sizing:border-box;position:relative}\n.",[1],"image-plus-horizontal,.",[1],"image-plus-vertical{background-color:#ccc;border-radius:",[0,3],";height:",[0,76],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,6],"}\n.",[1],"image-plus-vertical{height:",[0,6],";width:",[0,76],"}\n.",[1],"component-reply-head{-webkit-align-items:center;align-items:center;border-bottom:.5px solid #e6ebf5;border-radius:",[0,16]," ",[0,16]," 0 0;display:-webkit-flex;display:flex;height:",[0,92],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,0],"}\n.",[1],"component-reply-headtitle{color:#111e36;font-size:",[0,36],";font-weight:500}\n.",[1],"component-reply-headbtn{-webkit-align-items:center;align-items:center;background:transparent;border:none;color:#3c78ff;display:-webkit-flex;display:flex;font-size:",[0,32],";height:",[0,92],";-webkit-justify-content:center;justify-content:center;margin:",[0,0],";padding:",[0,0]," ",[0,30],";width:auto}\n.",[1],"component-reply-headbtn::after,.",[1],"component-reply-headbtn::before{border:none;content:\x22 \x22;display:none}\n.",[1],"component-reply-disable{color:#7e8da6}\n.",[1],"component-reply-scroll{-webkit-overflow-scrolling:touch;max-height:",[0,600],";overflow:auto}\n",],undefined,{path:"./package/component/reply/reply.wxss"});
}