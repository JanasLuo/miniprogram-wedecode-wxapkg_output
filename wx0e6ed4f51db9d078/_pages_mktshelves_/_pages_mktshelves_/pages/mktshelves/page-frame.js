var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/customization/index',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/customizer/index',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/index',{"component":true,"usingComponents":{"push-card":"./push/push","normal-card":"./normal/normal","replay-customize":"./replayCustomize/replayCustomize","replay-normal":"./replayNormal/replayNormal","customization-card":"./customization/index","customizer-card":"./customizer/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/normal/normal',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/push/push',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/replayCustomize/replayCustomize',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/replayNormal/replayNormal',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/product/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/mktshelves/chunk_0",["pages/mktshelves/legaocards/customization/index","pages/mktshelves/legaocards/customizer/index","pages/mktshelves/legaocards/index","pages/mktshelves/legaocards/normal/normal","pages/mktshelves/legaocards/push/push","pages/mktshelves/legaocards/replayCustomize/replayCustomize","pages/mktshelves/legaocards/replayNormal/replayNormal"]);__wxCodeSpace__.initializeCodeChunk("pages/mktshelves/chunk_1",["pages/mktshelves/product/index"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx35 || [];
__WXML_GLOBAL__.ops_set.$gwx35=z;
__WXML_GLOBAL__.ops_init.$gwx35=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx35();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/mktshelves/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/mktshelves/');$gwx35_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_0 || [];
function gz$gwx35_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain'])
Z([[7],[3,'watchSlice']])
Z([3,'handleWatchSlice'])
Z([3,'explain_normal watchSlice'])
Z([3,'index'])
Z([3,'watchSlice_icon'])
Z([3,'https://pages.ctrip.com/market/components/cocos/live/icon_explaincard_anims.png'])
Z([3,'看讲解'])
Z([[2,'||'],[[7],[3,'explaining']],[[2,'=='],[[7],[3,'explainStatus']],[1,2]]])
Z([3,'abs live'])
Z(z[4])
Z([3,'playing'])
Z(z[6])
Z([3,'讲解中'])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'explainStatus']],[1,1]],[[2,'=='],[[7],[3,'explainStatus']],[1,3]]],[[2,'!'],[[7],[3,'saleStatusText']]]])
Z([a,[3,'explain_normal '],[[2,'?:'],[[2,'=='],[[7],[3,'explainStatus']],[1,3]],[1,'explanation_close'],[1,'']]])
Z([3,'refreshStatus'])
Z([3,'ask_textStatus'])
Z([[7],[3,'item']])
Z([3,'explainStatus'])
Z([a,[3,'\n          '],[[2,'?:'],[[2,'=='],[[7],[3,'explainStatus']],[1,3]],[1,'已申请'],[1,'求讲解']],[3,'\n        ']])
Z([3,'handleLiveAskMessage'])
Z([3,'ask_message'])
Z(z[19])
Z([3,'\n          提问\n        '])
Z([3,'price'])
Z([[7],[3,'price']])
Z([3,'card_price'])
Z(z[25])
Z([3,'card_price_unit'])
Z([3,'¥'])
Z([3,'card_price_priceText'])
Z([a,[[7],[3,'price']]])
Z([3,'card_price_start'])
Z([3,'margin-left: 5rpx;'])
Z([3,'预算 /人'])
Z([3,'tags'])
Z([[2,'&&'],[[7],[3,'tags']],[[6],[[7],[3,'tags']],[3,'length']]])
Z([3,'tag-wrap'])
Z([[7],[3,'tags']])
Z(z[4])
Z([a,[[7],[3,'item']]])
Z([3,'details'])
Z([[2,'&&'],[[7],[3,'detailTags']],[[6],[[7],[3,'detailTags']],[3,'length']]])
Z([3,'details-wrap'])
Z([[7],[3,'detailTags']])
Z(z[4])
Z([a,z[41][1]])
Z([3,'wrap'])
Z([3,'w-left'])
Z([3,'productimage_wrap'])
Z([3,'productimage'])
Z([3,'imageUrl'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'localItem']],[3,'imageUrl']])
Z([[6],[[7],[3,'localItem']],[3,'saleStatusText']])
Z([3,'saleoff_box'])
Z([3,'saleoff_text'])
Z([a,[[6],[[7],[3,'localItem']],[3,'saleStatusText']]])
Z([[2,'=='],[[6],[[7],[3,'localItem']],[3,'recommendStatus']],[1,1]])
Z([3,'recommendicon'])
Z(z[53])
Z([3,'https://images3.c-ctrip.com/marketing/2023/03/sk/recommand.png'])
Z([3,'abs leftCorner'])
Z(z[4])
Z([a,[[6],[[7],[3,'localItem']],[3,'index']]])
Z([[10],[[7],[3,'localItem']]])
Z(z[0])
Z([3,'w-right'])
Z([3,'producttitle'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'localItem']],[3,'name']]])
Z(z[66])
Z(z[42])
Z(z[66])
Z(z[36])
Z([3,'foot'])
Z([3,'f-left'])
Z(z[66])
Z(z[25])
Z([3,'f-right'])
Z([3,'normal-btn'])
Z([a,[[6],[[7],[3,'localItem']],[3,'btnText']]])
Z([[6],[[7],[3,'localItem']],[3,'disableShopCard']])
Z([3,'card_btn_disabled'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
}
function gz$gwx35_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'priceText']]],[[7],[3,'price']]])
Z([3,'card_price'])
Z(z[0])
Z([3,'card_price_unit'])
Z([3,'¥'])
Z([3,'card_price_priceText'])
Z([a,[[2,'||'],[[6],[[7],[3,'price']],[3,'count']],[[7],[3,'price']]]])
Z([3,'card_price_start'])
Z([3,'margin-left: 5rpx;'])
Z([3,'/人'])
Z([3,'tags'])
Z([3,'tag-wrap'])
Z([[7],[3,'aggTags']])
Z([3,'index'])
Z([a,[[7],[3,'item']]])
Z([a,[3,'mkt_sk_card_layout list_scene_box_'],[[6],[[7],[3,'item']],[3,'index']]])
Z([3,'mkt_sk_card_left'])
Z([3,'mkt_sk_card_productimage'])
Z([3,'imageUrl'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z([3,'mkt_sk_card_position'])
Z([3,'mkt_sk_card_position_text'])
Z(z[14])
Z([a,[[6],[[7],[3,'item']],[3,'index']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z(z[23])
Z([3,'mkt_sk_card_position_live'])
Z(z[14])
Z([a,z[26][1]])
Z([3,'mkt_sk_card_position_playing'])
Z([3,'https://pages.ctrip.com/market/components/cocos/live/icon_explaincard_anims.png'])
Z([3,'讲解中'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'recommendStatus']],[1,1]])
Z([3,'mkt_sk_recommendicon'])
Z(z[20])
Z([3,'https://images3.c-ctrip.com/marketing/2023/03/sk/recommand.png'])
Z([[6],[[7],[3,'item']],[3,'saleStatusText']])
Z([3,'mkt_sk_explanation_saleoff_box'])
Z([3,'explainStatus'])
Z([3,'saleoff_text'])
Z([a,[[6],[[7],[3,'item']],[3,'saleStatusText']],[3,' ']])
Z([3,'mkt_sk_card_right'])
Z([3,'mkt_sk_card_producttitle'])
Z([3,'name'])
Z([[6],[[7],[3,'item']],[3,'bigMktImg']])
Z([3,'mkt_sk_card_bigMktImg'])
Z([3,'heightFix'])
Z(z[47])
Z([[6],[[7],[3,'item']],[3,'activityTag']])
Z([3,'mkt_sk_card_productactivitytag'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'activityTag']],[1,'热门活动']]])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'title']],[[6],[[7],[3,'item']],[3,'name']]],[3,'\n        ']])
Z([[10],[[7],[3,'localItem']]])
Z(z[11])
Z([3,'foot'])
Z([3,'f-left'])
Z(z[55])
Z(z[0])
Z([3,'f-right'])
Z([3,'normal-btn'])
Z([a,[[6],[[7],[3,'localItem']],[3,'btnText']]])
Z([[6],[[7],[3,'localItem']],[3,'disableShopCard']])
Z([3,'card_btn_disabled'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2
}
function gz$gwx35_XC_0_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'item']]]])
Z([3,'customClickHandle'])
Z([a,[3,'scene_box custom_scene_class exposure_trace_'],[[6],[[7],[3,'item']],[3,'index']],[3,' custom_'],[[7],[3,'cardCode']]])
Z([[7],[3,'item']])
Z([a,[3,'scene_box_'],z[2][4]])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'push-card']])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'customizer-card']])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'normal-card']])
Z([3,'clickHandlers'])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'replay-normal']])
Z(z[10])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'replay-customize']])
Z(z[10])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'customization-card']])
Z(z[10])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3
}
function gz$gwx35_XC_0_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'mkt_sk_card_layout list_scene_box_'],[[6],[[7],[3,'item']],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'mkt_sk_card_left'])
Z([3,'mkt_sk_card_productimage_wrap'])
Z([3,'mkt_sk_card_productimage'])
Z([3,'imageUrl'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'mkt_sk_card_position'])
Z([3,'mkt_sk_card_position_text'])
Z([3,'index'])
Z([a,[[6],[[7],[3,'item']],[3,'index']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'recommendStatus']],[1,1]])
Z([3,'mkt_sk_recommendicon'])
Z(z[6])
Z([3,'https://images3.c-ctrip.com/marketing/2023/03/sk/recommand.png'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z([3,'mkt_sk_explanationbox mkt_sk_explanation'])
Z([3,'explaining'])
Z([3,'mkt_sk_explanationicon'])
Z([3,'widthFix'])
Z([3,'https://images3.c-ctrip.com/marketing/2023/03/sk/explaining.gif'])
Z([3,'mkt_sk_explanation_ing'])
Z([3,'讲解中'])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,3]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'saleStatusText']]]])
Z([a,[3,'mkt_sk_explanation_item mkt_sk_explanation_askbox mkt_sk_explanation_askbox_addMessage '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,3]],[1,'mkt_sk_explanation_close'],[1,'']]])
Z([3,'refreshStatus'])
Z([3,'ask_textStatus'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'explainStatus'])
Z([3,'font-weight: 400;'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,3]],[1,'已申请'],[1,'求讲解']]])
Z([3,'handleLiveAskMessage'])
Z([3,'ask_message'])
Z(z[28])
Z(z[30])
Z(z[31])
Z([3,'提问'])
Z([[6],[[7],[3,'item']],[3,'saleStatusText']])
Z([3,'mkt_sk_explanation_saleoff_box'])
Z(z[30])
Z([3,'saleoff_text'])
Z([a,[[6],[[7],[3,'item']],[3,'saleStatusText']],[3,' ']])
Z([3,'mkt_sk_card_right'])
Z([3,'mkt_sk_card_producttitle'])
Z([3,'name'])
Z([3,'color: #222;white-space: normal;font-size: 14px;'])
Z([[6],[[7],[3,'item']],[3,'bigMktImg']])
Z([3,'mkt_sk_card_bigMktImg'])
Z([3,'heightFix'])
Z(z[48])
Z([[6],[[7],[3,'item']],[3,'activityTag']])
Z([3,'mkt_sk_card_productactivitytag'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'activityTag']],[1,'热门活动']]])
Z([a,[[6],[[7],[3,'item']],[3,'title']],[3,'\n    ']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'hasRankInfo']],[[6],[[7],[3,'item']],[3,'scoreBigThan45']]])
Z([a,[3,'mkt_sk_card_score_layout '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'rankTag']],[1,'mkt_sk_card_rangtag'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'score']])
Z([3,'score'])
Z([3,'white-space: nowrap;'])
Z([3,'mkt_sk_card_score'])
Z([a,[[6],[[7],[3,'item']],[3,'score']]])
Z([3,'mkt_sk_card_score_unit'])
Z([3,'分'])
Z([[6],[[7],[3,'item']],[3,'hasRankInfo']])
Z([3,'mkt_sk_card_rangtag_box'])
Z([[6],[[7],[3,'item']],[3,'scoreBigThan45']])
Z([3,' mkt_sk_card_rangtag_beforeicon'])
Z([3,'mkt_sk_card_rangtag_infobox'])
Z([3,'rankTag'])
Z([3,'mkt_sk_card_rangtag_icon'])
Z(z[50])
Z([3,'https://images3.c-ctrip.com/marketing/2022/11/%E5%8F%A3%E7%A2%91%E6%A6%9Clogo.png'])
Z([3,'mkt_sk_card_rangtag_text'])
Z([a,[[6],[[7],[3,'item']],[3,'rankTag']]])
Z([[6],[[7],[3,'item']],[3,'zoneName']])
Z([3,'mkt_sk_card_zoneName_box'])
Z([3,'mkt_sk_card_zoneName_infobox'])
Z([3,'zoneName'])
Z([3,'mkt_sk_card_zoneName_icon'])
Z(z[50])
Z([3,'https://images3.c-ctrip.com/marketing/2023/03/sk/geoIcon3.png'])
Z([3,'mkt_sk_card_zoneName_text'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'zoneName']],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'showCommentsCount']])
Z([3,'line-v mkt_sk_card_commentsCount_icon'])
Z([3,'comment-count mkt_sk_card_commentsCount_count'])
Z([3,'showCommentsCount'])
Z([a,[[6],[[7],[3,'item']],[3,'showCommentsCount']],[3,'条点评']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]],[[6],[[7],[3,'item']],[3,'tuanTag']]])
Z([3,'mkt_sk_card_taglist'])
Z([[6],[[7],[3,'item']],[3,'holidayLabel']])
Z([3,'mkt_sk_card_tuanTag'])
Z([3,'mkt_sk_card_tuanTagitem'])
Z([3,'customerTags'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'holidayLabel']],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'tuanTag']])
Z(z[93])
Z(z[94])
Z(z[95])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'tuanTag']],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]])
Z([[6],[[7],[3,'item']],[3,'customerTags']])
Z(z[10])
Z([3,'mkt_sk_card_tagitem'])
Z(z[95])
Z([a,[[7],[3,'item']]])
Z([3,'mkt_sk_card_price_layout'])
Z([3,'mkt_sk_card_price_wrap'])
Z([3,'mkt_sk_card_price_box'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'priceText']]],[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'mkt_sk_card_price'])
Z([3,'price'])
Z([3,'color: rgba(255, 0, 27, 1);white-space: nowrap;font-size: 20px;font-weight: 700;'])
Z([3,'mkt_sk_card_price_unit'])
Z([3,'¥'])
Z([3,'mkt_sk_card_price_priceText'])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'price']],[3,'count']],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'mkt_sk_card_price_start'])
Z([3,'起'])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'nights']],[1,1]])
Z([3,'mkt_sk_card_price_priceSuffix'])
Z([a,[3,'/'],[[2,'||'],[[6],[[7],[3,'item']],[3,'nights']],[1,1]],[3,'晚']])
Z([[6],[[7],[3,'item']],[3,'marketPrice']])
Z([3,'mkt_sk_card_price_originPrice'])
Z([a,z[116],[[6],[[7],[3,'item']],[3,'marketPrice']]])
Z([[6],[[7],[3,'item']],[3,'priceText']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'priceText']],[1,'免费']],[[2,'=='],[[6],[[7],[3,'item']],[3,'priceText']],[1,'免费预约']]])
Z([3,'mkt_sk_card_priceText_empty'])
Z([a,[[6],[[7],[3,'item']],[3,'priceText']]])
Z(z[129])
Z([a,z[130][1]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'reducePrice']]],[[6],[[7],[3,'item']],[3,'marketPrice']]],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reduction']],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'showMarketPrice']]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'discount']],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'showMarketPrice']]]]])
Z([3,'mkt_sk_card_reducedPrice'])
Z([[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'count']])
Z([3,'mkt_sk_card_reduced_text'])
Z([3,'reduction'])
Z([3,'font-weight: 500;'])
Z([a,[3,'共省¥'],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'count']]])
Z([[6],[[7],[3,'item']],[3,'prizeDiscount']])
Z([3,'mkt_sk_card_discount_text'])
Z([3,'discount'])
Z([a,[[6],[[7],[3,'item']],[3,'prizeDiscount']],[3,'折']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reducePrice']],[[6],[[7],[3,'item']],[3,'marketPrice']]],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reduction']],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'showMarketPrice']]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'discount']],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'showMarketPrice']]]]])
Z(z[134])
Z(z[135])
Z(z[136])
Z(z[137])
Z([a,z[139][1],z[139][2]])
Z([[6],[[7],[3,'item']],[3,'reducePrice']])
Z(z[141])
Z(z[142])
Z([a,[3,'用券已减¥'],[[6],[[7],[3,'item']],[3,'reducePrice']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'extras']],[[6],[[6],[[7],[3,'item']],[3,'extras']],[3,'SPaddCart']]])
Z([3,'mkt_sk_card_cart_box'])
Z([3,'handleAddToCart'])
Z([3,'mkt_sk_card_cart_unit'])
Z(z[29])
Z([3,'addToCart'])
Z([3,'mkt_sk_card_cart_image'])
Z(z[5])
Z(z[6])
Z([3,'https://dimg04.c-ctrip.com/images/1qv2612000ihtyz978FA3.png'])
Z([3,'mkt_sk_card_btn_unit mkt_sk_card_cart_btn_unit'])
Z([3,'btnText'])
Z([3,'color: rgba(255, 255, 255, 1);background:#ff001b'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'saleStatus']],[1,2]],[1,'待开抢'],[[2,'||'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'btnText']],[[6],[[6],[[7],[3,'item']],[3,'btnText']],[3,'content']]],[[6],[[7],[3,'item']],[3,'btnText']]],[1,'抢购']]]])
Z([[6],[[7],[3,'item']],[3,'disableShopCard']])
Z([3,'mkt_sk_card_btn_disabled'])
Z([3,'mkt_sk_card_btn_box'])
Z([3,'mkt_sk_card_btn_unit'])
Z(z[165])
Z([a,z[167][1]])
Z(z[168])
Z(z[169])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4
}
function gz$gwx35_XC_0_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'mkt_sk_card_layout list_scene_box_'],[[6],[[7],[3,'item']],[3,'index']]])
Z([3,'mkt_sk_card_left'])
Z([3,'mkt_sk_card_productimage'])
Z([3,'imageUrl'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z([3,'mkt_sk_card_position'])
Z([3,'mkt_sk_card_position_text'])
Z([3,'index'])
Z([a,[[6],[[7],[3,'item']],[3,'index']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z(z[7])
Z([3,'mkt_sk_card_position_live'])
Z(z[9])
Z([a,z[10][1]])
Z([3,'mkt_sk_card_position_playing'])
Z([3,'https://pages.ctrip.com/market/components/cocos/live/icon_explaincard_anims.png'])
Z([3,'讲解中'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'recommendStatus']],[1,1]])
Z([3,'mkt_sk_recommendicon'])
Z(z[4])
Z([3,'https://images3.c-ctrip.com/marketing/2023/03/sk/recommand.png'])
Z([[6],[[7],[3,'item']],[3,'saleStatusText']])
Z([3,'mkt_sk_explanation_saleoff_box'])
Z([3,'explainStatus'])
Z([3,'saleoff_text'])
Z([a,[[6],[[7],[3,'item']],[3,'saleStatusText']],[3,' ']])
Z([3,'mkt_sk_card_right'])
Z([3,'mkt_sk_card_producttitle'])
Z([3,'name'])
Z([[6],[[7],[3,'item']],[3,'bigMktImg']])
Z([3,'mkt_sk_card_bigMktImg'])
Z([3,'heightFix'])
Z(z[31])
Z([[6],[[7],[3,'item']],[3,'activityTag']])
Z([3,'mkt_sk_card_productactivitytag'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'activityTag']],[1,'热门活动']]])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'title']],[[6],[[7],[3,'item']],[3,'name']]],[3,'\n    ']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'rankTag']],[[6],[[7],[3,'item']],[3,'scoreBigThan45']]])
Z([a,[3,'mkt_sk_card_score_layout '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'rankTag']],[1,'mkt_sk_card_rangtag'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'rankTag']])
Z([3,'mkt_sk_card_rangtag_box'])
Z([3,'mkt_sk_card_rangtag_infobox'])
Z([3,'rankTag'])
Z([3,'mkt_sk_card_rangtag_icon'])
Z(z[33])
Z([3,'https://images3.c-ctrip.com/marketing/2022/11/%E5%8F%A3%E7%A2%91%E6%A6%9Clogo.png'])
Z([3,'mkt_sk_card_rangtag_text'])
Z([a,[[6],[[7],[3,'item']],[3,'rankTag']]])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]],[[6],[[7],[3,'item']],[3,'tuanTag']]])
Z([3,'mkt_sk_card_taglist'])
Z([[6],[[7],[3,'item']],[3,'tuanTag']])
Z([3,'mkt_sk_card_tuanTag'])
Z([3,'mkt_sk_card_tuanTagitem'])
Z([3,'customerTags'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'tuanTag']],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]])
Z([[6],[[7],[3,'item']],[3,'customerTags']])
Z(z[9])
Z([3,'mkt_sk_card_tagitem'])
Z(z[55])
Z([a,[[7],[3,'item']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'marketPrice']],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reduction']],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'showMarketPrice']]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'discount']],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'showMarketPrice']]]]])
Z([3,'mkt_sk_card_reducedPrice_layout'])
Z([3,'mkt_sk_card_reducedPrice'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'count']],[1,'NaN']]])
Z([3,'mkt_sk_card_discount_text'])
Z([3,'discount'])
Z([3,'mkt_sk_card_discount_icon'])
Z([3,''])
Z([3,'https://images3.c-ctrip.com/marketing/2023/12/live/icon_prize_decount.png'])
Z([a,[3,'\n            低至'],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'count']],[3,'折\n          ']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'count']],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'count']]]])
Z([3,'mkt_sk_card_reduced_text'])
Z([3,'reduction'])
Z(z[69])
Z(z[70])
Z(z[71])
Z([a,[3,'\n            已减¥'],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'count']],[3,'\n          ']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([3,'mkt_sk_card_price_layout'])
Z([3,'mkt_sk_card_price_wrap'])
Z([3,'mkt_sk_card_price_box'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'priceText']]],[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'mkt_sk_card_price'])
Z([3,'price'])
Z([3,'mkt_sk_card_price_unit'])
Z([3,'¥'])
Z([a,[3,'mkt_sk_card_price_priceText '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'price']],[[2,'>'],[[2,'*'],[[6],[[7],[3,'item']],[3,'price']],[1,1]],[1,99999]]],[1,'mkt_sk_card_price_small'],[1,'']]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'price']],[3,'count']],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'mkt_sk_card_price_start'])
Z([3,'起'])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'nights']],[1,2]])
Z([3,'mkt_sk_card_price_priceSuffix'])
Z([a,[3,'/'],[[6],[[7],[3,'item']],[3,'nights']],[3,'晚']])
Z([[6],[[7],[3,'item']],[3,'priceText']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'priceText']],[1,'免费']],[[2,'=='],[[6],[[7],[3,'item']],[3,'priceText']],[1,'免费预约']]])
Z([3,'mkt_sk_card_priceText_empty'])
Z([a,[[6],[[7],[3,'item']],[3,'priceText']]])
Z([3,'mkt_sk_card_price_priceText'])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'mkt_sk_card_btn_box'])
Z([3,'mkt_sk_card_btn_unit'])
Z([3,'btnText'])
Z([3,'mkt_sk_card_btn_title'])
Z([a,[1,'抢']])
Z([[6],[[7],[3,'item']],[3,'disableShopCard']])
Z([3,'mkt_sk_card_btn_disabled'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'price']]],[[6],[[7],[3,'item']],[3,'priceText']]])
Z(z[81])
Z([3,'mkt_sk_card_price_wrap mkt_sk_card_priceText_wrap'])
Z(z[96])
Z([3,'mkt_sk_card_priceText_empty mkt_sk_card_custom_priceText'])
Z([a,z[99][1]])
Z(z[102])
Z(z[103])
Z(z[104])
Z(z[105])
Z([a,[[2,'||'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'btnText']],[[6],[[6],[[7],[3,'item']],[3,'btnText']],[3,'content']]],[[6],[[7],[3,'item']],[3,'btnText']]],[1,'抢']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'price']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'priceText']]]])
Z(z[81])
Z([3,'mkt_sk_card_price_layout_empty'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'priceText']],[1,'去看看']]])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5
}
function gz$gwx35_XC_0_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain'])
Z([[7],[3,'explaining']])
Z([3,'abs live'])
Z([3,'index'])
Z([3,'playing'])
Z([3,'https://pages.ctrip.com/market/components/cocos/live/icon_explaincard_anims.png'])
Z([3,'讲解中'])
Z([3,'price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'priceText']]],[[7],[3,'price']]])
Z([3,'card_price'])
Z(z[7])
Z([3,'card_price_unit'])
Z([3,'¥'])
Z([3,'card_price_priceText'])
Z([a,[[2,'||'],[[6],[[7],[3,'price']],[3,'count']],[[7],[3,'price']]]])
Z([3,'card_price_start'])
Z([3,'margin-left: 5rpx;'])
Z([3,'/人'])
Z([3,'tags'])
Z([3,'tag-wrap'])
Z([[7],[3,'aggTags']])
Z(z[3])
Z([a,[[7],[3,'item']]])
Z([3,'wrap'])
Z([3,'w-left'])
Z([3,'productimage_wrap'])
Z([3,'productimage'])
Z([3,'imageUrl'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'localItem']],[3,'imageUrl']])
Z([3,'abs leftCorner'])
Z(z[3])
Z([a,[[6],[[7],[3,'localItem']],[3,'index']]])
Z([[10],[[7],[3,'localItem']]])
Z(z[0])
Z([3,'w-right'])
Z([3,'producttitle'])
Z([3,'name'])
Z([a,[3,'\n      '],[[6],[[7],[3,'localItem']],[3,'name']],[3,'\n    ']])
Z(z[33])
Z(z[18])
Z([3,'foot'])
Z([3,'f-left'])
Z(z[33])
Z(z[7])
Z([3,'f-right'])
Z([3,'normal-btn'])
Z([a,[[6],[[7],[3,'localItem']],[3,'btnText']]])
Z([[6],[[7],[3,'localItem']],[3,'disableShopCard']])
Z([3,'card_btn_disabled'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6
}
function gz$gwx35_XC_0_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain'])
Z([[7],[3,'explaining']])
Z([3,'abs live'])
Z([3,'index'])
Z([3,'playing'])
Z([3,'https://pages.ctrip.com/market/components/cocos/live/icon_explaincard_anims.png'])
Z([3,'讲解中'])
Z([3,'rank'])
Z([[2,'!'],[[2,'!'],[[7],[3,'rankTag']]]])
Z([3,'rangtag_box'])
Z([3,'rangtag_infobox'])
Z([3,'rankTag'])
Z([3,'rankTag-wrap'])
Z([3,'rangtag_icon'])
Z([3,'aspectFill'])
Z([3,'https://dimg04.c-ctrip.com/images/1ou4312000kk90sfj66A9.png'])
Z([3,'rangtag_text'])
Z([a,[[7],[3,'rankTag']]])
Z([3,'tags'])
Z([3,'tag-wrap'])
Z([[7],[3,'customerTags']])
Z(z[3])
Z([a,[[7],[3,'item']]])
Z([3,'price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'priceText']]],[[7],[3,'price']]])
Z([3,'card_price'])
Z(z[23])
Z([3,'card_price_unit'])
Z([3,'¥'])
Z([3,'card_price_priceText'])
Z([a,[[2,'||'],[[6],[[7],[3,'price']],[3,'count']],[[7],[3,'price']]]])
Z([3,'card_price_start'])
Z([3,'起'])
Z([[2,'>='],[[7],[3,'nights']],[1,2]])
Z(z[31])
Z([a,[3,'/'],[[7],[3,'nights']],[3,'晚']])
Z([[7],[3,'marketPrice']])
Z([3,'card_price_start market-price'])
Z([a,z[28],[[7],[3,'marketPrice']]])
Z([3,'priceLow'])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[7],[3,'discount']],[3,'count']],[1,'NaN']]])
Z([3,'discount_text'])
Z([3,'discount'])
Z([3,'discount_icon'])
Z([3,''])
Z([3,'https://images3.c-ctrip.com/marketing/2023/12/live/icon_prize_decount.png'])
Z([a,[3,'低至'],[[6],[[7],[3,'discount']],[3,'count']],[3,'折\n    ']])
Z([[2,'&&'],[[6],[[7],[3,'reduction']],[3,'count']],[[2,'!'],[[6],[[7],[3,'discount']],[3,'count']]]])
Z(z[41])
Z([3,'reduction'])
Z(z[43])
Z(z[44])
Z(z[45])
Z([a,[3,'已减¥'],[[6],[[7],[3,'reduction']],[3,'count']]])
Z([3,'cart-btn'])
Z([3,'btn'])
Z([[7],[3,'disableShopCard']])
Z([3,'card_btn_disabled'])
Z([3,'handleAddToCart'])
Z([3,'b-left'])
Z([[7],[3,'SPaddCart']])
Z([3,'card_cart_image'])
Z([3,'imageUrl'])
Z(z[14])
Z([3,'https://dimg04.c-ctrip.com/images/1qv2612000ihtyz978FA3.png'])
Z([3,'b-right'])
Z([3,'card_btn_title'])
Z([a,[[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'btnText']],[[6],[[7],[3,'btnText']],[3,'content']]],[[7],[3,'btnText']]],[1,'抢']]])
Z([3,'cart-btn2'])
Z([3,'btn2'])
Z(z[56])
Z(z[57])
Z([3,'card_btn_title2'])
Z([a,z[67][1]])
Z([3,'wrap'])
Z([3,'w-left'])
Z([3,'productimage_wrap'])
Z([3,'productimage'])
Z(z[62])
Z(z[14])
Z([[6],[[7],[3,'localItem']],[3,'imageUrl']])
Z([3,'abs leftCorner'])
Z(z[3])
Z([a,[[6],[[7],[3,'localItem']],[3,'index']]])
Z([[10],[[7],[3,'localItem']]])
Z(z[0])
Z([3,'w-right'])
Z([3,'producttitle'])
Z([3,'name'])
Z([a,[3,'\n      '],[[6],[[7],[3,'localItem']],[3,'name']],[3,'\n    ']])
Z(z[84])
Z([[2,'?:'],[[6],[[7],[3,'localItem']],[3,'rankTag']],[1,'rank'],[1,'tags']])
Z([[2,'!'],[[6],[[7],[3,'localItem']],[3,'SPaddCart']]])
Z([3,'foot2'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'localItem']],[3,'priceText']]],[[6],[[7],[3,'localItem']],[3,'price']]]],[[2,'!'],[[2,'&&'],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[1,'NaN']]]]],[1,'padding-left: 0'],[1,'']])
Z(z[84])
Z(z[39])
Z(z[84])
Z(z[23])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'localItem']],[3,'priceText']]],[[6],[[7],[3,'localItem']],[3,'price']]]],[[2,'!'],[[2,'&&'],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[1,'NaN']]]]])
Z(z[84])
Z(z[68])
Z(z[84])
Z(z[54])
Z([[6],[[7],[3,'localItem']],[3,'SPaddCart']])
Z([3,'foot'])
Z([3,'f-left'])
Z(z[84])
Z(z[39])
Z(z[84])
Z(z[23])
Z([3,'f-right'])
Z(z[84])
Z(z[54])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_0=true;
var x=['./pages/mktshelves/legaocards/customization/index.wxml','./pages/mktshelves/legaocards/customizer/index.wxml','./pages/mktshelves/legaocards/index.wxml','./pages/mktshelves/legaocards/normal/normal.wxml','./pages/mktshelves/legaocards/push/push.wxml','./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml','./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'];d_[x[0]]={}
d_[x[0]]["explain"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':explain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-name',2],[],e,s,gg)
var oD=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(xC,oD)
var fE=_n('text')
var cF=_oz(z,7,e,s,gg)
_(fE,cF)
_(xC,fE)
_(oB,xC)
}
else{oB.wxVkey=2
var hG=_v()
_(oB,hG)
if(_oz(z,8,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'view',['class',9,'data-name',1],[],e,s,gg)
var cI=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oH,cI)
var oJ=_n('text')
var lK=_oz(z,13,e,s,gg)
_(oJ,lK)
_(oH,oJ)
_(hG,oH)
}
else if(_oz(z,14,e,s,gg)){hG.wxVkey=2
var aL=_n('view')
_rz(z,aL,'class',15,e,s,gg)
var tM=_mz(z,'view',['catchtap',16,'class',1,'data-item',2,'data-name',3],[],e,s,gg)
var eN=_oz(z,20,e,s,gg)
_(tM,eN)
_(aL,tM)
var bO=_mz(z,'view',['catchtap',21,'class',1,'data-name',2],[],e,s,gg)
var oP=_oz(z,24,e,s,gg)
_(bO,oP)
_(aL,bO)
_(hG,aL)
}
hG.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,26,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'text',['class',27,'data-name',1],[],e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',29,e,s,gg)
var fE=_oz(z,30,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('text')
_rz(z,cF,'class',31,e,s,gg)
var hG=_oz(z,32,e,s,gg)
_(cF,hG)
_(xC,cF)
var oH=_mz(z,'text',['class',33,'style',1],[],e,s,gg)
var cI=_oz(z,35,e,s,gg)
_(oH,cI)
_(xC,oH)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,37,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',38,e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_n('text')
var lK=_oz(z,41,hG,cF,gg)
_(oJ,lK)
_(oH,oJ)
return oH
}
oD.wxXCkey=2
_2z(z,39,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["details"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':details'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,43,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',44,e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_n('text')
var lK=_oz(z,47,hG,cF,gg)
_(oJ,lK)
_(oH,oJ)
return oH
}
oD.wxXCkey=2
_2z(z,45,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',48,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',49,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',50,e,s,gg)
var hG=_mz(z,'image',['class',51,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,55,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',56,e,s,gg)
var cI=_n('text')
_rz(z,cI,'class',57,e,s,gg)
var oJ=_oz(z,58,e,s,gg)
_(cI,oJ)
_(oH,cI)
_(cF,oH)
}
cF.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,59,e,s,gg)){oD.wxVkey=1
var lK=_mz(z,'image',['class',60,'mode',1,'src',2],[],e,s,gg)
_(oD,lK)
}
var aL=_mz(z,'text',['class',63,'data-name',1],[],e,s,gg)
var tM=_oz(z,65,e,s,gg)
_(aL,tM)
_(xC,aL)
var eN=_v()
_(xC,eN)
var bO=_oz(z,67,e,s,gg)
var oP=_gd(x[0],bO,e_,d_)
if(oP){
var xQ=_1z(z,66,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[0],56,18)
oD.wxXCkey=1
_(oB,xC)
var oR=_n('view')
_rz(z,oR,'class',68,e,s,gg)
var fS=_mz(z,'view',['class',69,'data-name',1],[],e,s,gg)
var cT=_oz(z,71,e,s,gg)
_(fS,cT)
_(oR,fS)
var hU=_v()
_(oR,hU)
var oV=_oz(z,73,e,s,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,72,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],60,18)
var lY=_v()
_(oR,lY)
var aZ=_oz(z,75,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,74,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],61,18)
var b3=_n('view')
_rz(z,b3,'class',76,e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',77,e,s,gg)
var x5=_v()
_(o4,x5)
var o6=_oz(z,79,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,78,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],64,22)
_(b3,o4)
var h9=_n('view')
_rz(z,h9,'class',80,e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'class',81,e,s,gg)
var oBB=_oz(z,82,e,s,gg)
_(cAB,oBB)
_(h9,cAB)
var o0=_v()
_(h9,o0)
if(_oz(z,83,e,s,gg)){o0.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',84,e,s,gg)
_(o0,lCB)
}
o0.wxXCkey=1
_(b3,h9)
_(oR,b3)
_(oB,oR)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_2()
var b=x[1]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customizer/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'text',['class',2,'data-name',1],[],e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',4,e,s,gg)
var fE=_oz(z,5,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('text')
_rz(z,cF,'class',6,e,s,gg)
var hG=_oz(z,7,e,s,gg)
_(cF,hG)
_(xC,cF)
var oH=_mz(z,'text',['class',8,'style',1],[],e,s,gg)
var cI=_oz(z,10,e,s,gg)
_(oH,cI)
_(xC,oH)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_2()
var b=x[1]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customizer/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',12,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('text')
var oJ=_oz(z,15,cF,fE,gg)
_(cI,oJ)
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,13,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx35_XC_0_2()
var tEB=_n('view')
_rz(z,tEB,'class',16,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',17,e,s,gg)
var fKB=_mz(z,'image',['class',18,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(eFB,fKB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,22,e,s,gg)){bGB.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',23,e,s,gg)
var hMB=_mz(z,'view',['class',24,'data-name',1],[],e,s,gg)
var oNB=_oz(z,26,e,s,gg)
_(hMB,oNB)
_(cLB,hMB)
_(bGB,cLB)
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,27,e,s,gg)){oHB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',28,e,s,gg)
var oPB=_mz(z,'view',['class',29,'data-name',1],[],e,s,gg)
var lQB=_n('view')
var aRB=_oz(z,31,e,s,gg)
_(lQB,aRB)
_(oPB,lQB)
var tSB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(oPB,tSB)
var eTB=_n('view')
var bUB=_oz(z,34,e,s,gg)
_(eTB,bUB)
_(oPB,eTB)
_(cOB,oPB)
_(oHB,cOB)
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,35,e,s,gg)){xIB.wxVkey=1
var oVB=_mz(z,'image',['class',36,'mode',1,'src',2],[],e,s,gg)
_(xIB,oVB)
}
var oJB=_v()
_(eFB,oJB)
if(_oz(z,39,e,s,gg)){oJB.wxVkey=1
var xWB=_mz(z,'view',['class',40,'data-name',1],[],e,s,gg)
var oXB=_n('view')
_rz(z,oXB,'class',42,e,s,gg)
var fYB=_oz(z,43,e,s,gg)
_(oXB,fYB)
_(xWB,oXB)
_(oJB,xWB)
}
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
_(tEB,eFB)
var cZB=_n('view')
_rz(z,cZB,'class',44,e,s,gg)
var h1B=_n('view')
var o2B=_mz(z,'view',['class',45,'data-name',1],[],e,s,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,47,e,s,gg)){c3B.wxVkey=1
var l5B=_mz(z,'image',['class',48,'mode',1,'src',2],[],e,s,gg)
_(c3B,l5B)
}
var o4B=_v()
_(o2B,o4B)
if(_oz(z,51,e,s,gg)){o4B.wxVkey=1
var a6B=_n('text')
_rz(z,a6B,'class',52,e,s,gg)
var t7B=_oz(z,53,e,s,gg)
_(a6B,t7B)
_(o4B,a6B)
}
var e8B=_oz(z,54,e,s,gg)
_(o2B,e8B)
c3B.wxXCkey=1
o4B.wxXCkey=1
_(h1B,o2B)
var b9B=_v()
_(h1B,b9B)
var o0B=_oz(z,56,e,s,gg)
var xAC=_gd(x[1],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[1],169,22)
_(cZB,h1B)
var fCC=_n('view')
_rz(z,fCC,'class',57,e,s,gg)
var cDC=_n('view')
_rz(z,cDC,'class',58,e,s,gg)
var hEC=_v()
_(cDC,hEC)
var oFC=_oz(z,60,e,s,gg)
var cGC=_gd(x[1],oFC,e_,d_)
if(cGC){
var oHC=_1z(z,59,e,s,gg) || {}
var cur_globalf=gg.f
hEC.wxXCkey=3
cGC(oHC,oHC,hEC,gg)
gg.f=cur_globalf
}
else _w(oFC,x[1],173,22)
_(fCC,cDC)
var lIC=_n('view')
_rz(z,lIC,'class',61,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',62,e,s,gg)
var eLC=_oz(z,63,e,s,gg)
_(tKC,eLC)
_(lIC,tKC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,64,e,s,gg)){aJC.wxVkey=1
var bMC=_n('view')
_rz(z,bMC,'class',65,e,s,gg)
_(aJC,bMC)
}
aJC.wxXCkey=1
_(fCC,lIC)
_(cZB,fCC)
_(tEB,cZB)
_(r,tEB)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx35_XC_0_3()
var xOC=_v()
_(r,xOC)
if(_oz(z,0,e,s,gg)){xOC.wxVkey=1
var oPC=_mz(z,'view',['bindtap',1,'class',1,'data-item',2,'id',3],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,5,e,s,gg)){fQC.wxVkey=1
var lWC=_n('push-card')
_rz(z,lWC,'item',6,e,s,gg)
_(fQC,lWC)
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,7,e,s,gg)){cRC.wxVkey=1
var aXC=_n('customizer-card')
_rz(z,aXC,'item',8,e,s,gg)
_(cRC,aXC)
}
var hSC=_v()
_(oPC,hSC)
if(_oz(z,9,e,s,gg)){hSC.wxVkey=1
var tYC=_mz(z,'normal-card',['bind:clickHandlers',10,'item',1],[],e,s,gg)
_(hSC,tYC)
}
var oTC=_v()
_(oPC,oTC)
if(_oz(z,12,e,s,gg)){oTC.wxVkey=1
var eZC=_mz(z,'replay-normal',['bind:clickHandlers',13,'item',1],[],e,s,gg)
_(oTC,eZC)
}
var cUC=_v()
_(oPC,cUC)
if(_oz(z,15,e,s,gg)){cUC.wxVkey=1
var b1C=_mz(z,'replay-customize',['bind:clickHandlers',16,'item',1],[],e,s,gg)
_(cUC,b1C)
}
var oVC=_v()
_(oPC,oVC)
if(_oz(z,18,e,s,gg)){oVC.wxVkey=1
var o2C=_mz(z,'customization-card',['bind:clickHandlers',19,'item',1],[],e,s,gg)
_(oVC,o2C)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
cRC.wxXCkey=1
cRC.wxXCkey=3
hSC.wxXCkey=1
hSC.wxXCkey=3
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
oVC.wxXCkey=1
oVC.wxXCkey=3
_(xOC,oPC)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx35_XC_0_4()
var o4C=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var f5C=_n('view')
_rz(z,f5C,'class',2,e,s,gg)
var c9C=_n('view')
_rz(z,c9C,'class',3,e,s,gg)
var o0C=_mz(z,'image',['class',4,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(c9C,o0C)
_(f5C,c9C)
var lAD=_n('view')
_rz(z,lAD,'class',8,e,s,gg)
var aBD=_mz(z,'view',['class',9,'data-name',1],[],e,s,gg)
var tCD=_oz(z,11,e,s,gg)
_(aBD,tCD)
_(lAD,aBD)
_(f5C,lAD)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,12,e,s,gg)){c6C.wxVkey=1
var eDD=_mz(z,'image',['class',13,'mode',1,'src',2],[],e,s,gg)
_(c6C,eDD)
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,16,e,s,gg)){h7C.wxVkey=1
var bED=_mz(z,'view',['class',17,'data-name',1],[],e,s,gg)
var oFD=_mz(z,'image',['class',19,'mode',1,'src',2],[],e,s,gg)
_(bED,oFD)
var xGD=_n('view')
_rz(z,xGD,'class',22,e,s,gg)
var oHD=_oz(z,23,e,s,gg)
_(xGD,oHD)
_(bED,xGD)
_(h7C,bED)
}
else if(_oz(z,24,e,s,gg)){h7C.wxVkey=2
var fID=_n('view')
_rz(z,fID,'class',25,e,s,gg)
var cJD=_mz(z,'view',['catchtap',26,'class',1,'data-index',2,'data-item',3,'data-name',4,'style',5],[],e,s,gg)
var hKD=_oz(z,32,e,s,gg)
_(cJD,hKD)
_(fID,cJD)
var oLD=_mz(z,'view',['catchtap',33,'class',1,'data-index',2,'data-name',3,'style',4],[],e,s,gg)
var cMD=_oz(z,38,e,s,gg)
_(oLD,cMD)
_(fID,oLD)
_(h7C,fID)
}
var o8C=_v()
_(f5C,o8C)
if(_oz(z,39,e,s,gg)){o8C.wxVkey=1
var oND=_mz(z,'view',['class',40,'data-name',1],[],e,s,gg)
var lOD=_n('view')
_rz(z,lOD,'class',42,e,s,gg)
var aPD=_oz(z,43,e,s,gg)
_(lOD,aPD)
_(oND,lOD)
_(o8C,oND)
}
c6C.wxXCkey=1
h7C.wxXCkey=1
o8C.wxXCkey=1
_(o4C,f5C)
var tQD=_n('view')
_rz(z,tQD,'class',44,e,s,gg)
var oTD=_mz(z,'view',['class',45,'data-name',1,'style',2],[],e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,48,e,s,gg)){xUD.wxVkey=1
var fWD=_mz(z,'image',['class',49,'mode',1,'src',2],[],e,s,gg)
_(xUD,fWD)
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,52,e,s,gg)){oVD.wxVkey=1
var cXD=_n('text')
_rz(z,cXD,'class',53,e,s,gg)
var hYD=_oz(z,54,e,s,gg)
_(cXD,hYD)
_(oVD,cXD)
}
var oZD=_oz(z,55,e,s,gg)
_(oTD,oZD)
xUD.wxXCkey=1
oVD.wxXCkey=1
_(tQD,oTD)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,56,e,s,gg)){eRD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',57,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,58,e,s,gg)){o2D.wxVkey=1
var e6D=_mz(z,'text',['data-name',59,'style',1],[],e,s,gg)
var b7D=_n('text')
_rz(z,b7D,'class',61,e,s,gg)
var o8D=_oz(z,62,e,s,gg)
_(b7D,o8D)
_(e6D,b7D)
var x9D=_n('text')
_rz(z,x9D,'class',63,e,s,gg)
var o0D=_oz(z,64,e,s,gg)
_(x9D,o0D)
_(e6D,x9D)
_(o2D,e6D)
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,65,e,s,gg)){l3D.wxVkey=1
var fAE=_n('view')
_rz(z,fAE,'class',66,e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,67,e,s,gg)){cBE.wxVkey=1
var hCE=_n('text')
_rz(z,hCE,'class',68,e,s,gg)
_(cBE,hCE)
}
var oDE=_mz(z,'view',['class',69,'data-name',1],[],e,s,gg)
var cEE=_mz(z,'image',['class',71,'mode',1,'src',2],[],e,s,gg)
_(oDE,cEE)
var oFE=_n('text')
_rz(z,oFE,'class',74,e,s,gg)
var lGE=_oz(z,75,e,s,gg)
_(oFE,lGE)
_(oDE,oFE)
_(fAE,oDE)
cBE.wxXCkey=1
_(l3D,fAE)
}
var a4D=_v()
_(c1D,a4D)
if(_oz(z,76,e,s,gg)){a4D.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',77,e,s,gg)
var tIE=_mz(z,'view',['class',78,'data-name',1],[],e,s,gg)
var eJE=_mz(z,'image',['class',80,'mode',1,'src',2],[],e,s,gg)
_(tIE,eJE)
var bKE=_n('text')
_rz(z,bKE,'class',83,e,s,gg)
var oLE=_oz(z,84,e,s,gg)
_(bKE,oLE)
_(tIE,bKE)
_(aHE,tIE)
_(a4D,aHE)
}
var t5D=_v()
_(c1D,t5D)
if(_oz(z,85,e,s,gg)){t5D.wxVkey=1
var xME=_n('text')
_rz(z,xME,'class',86,e,s,gg)
_(t5D,xME)
var oNE=_mz(z,'text',['class',87,'data-name',1],[],e,s,gg)
var fOE=_oz(z,89,e,s,gg)
_(oNE,fOE)
_(t5D,oNE)
}
o2D.wxXCkey=1
l3D.wxXCkey=1
a4D.wxXCkey=1
t5D.wxXCkey=1
_(eRD,c1D)
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,90,e,s,gg)){bSD.wxVkey=1
var cPE=_n('view')
_rz(z,cPE,'class',91,e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,92,e,s,gg)){hQE.wxVkey=1
var oTE=_n('view')
_rz(z,oTE,'class',93,e,s,gg)
var lUE=_mz(z,'view',['class',94,'data-name',1],[],e,s,gg)
var aVE=_oz(z,96,e,s,gg)
_(lUE,aVE)
_(oTE,lUE)
_(hQE,oTE)
}
var oRE=_v()
_(cPE,oRE)
if(_oz(z,97,e,s,gg)){oRE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',98,e,s,gg)
var eXE=_mz(z,'view',['class',99,'data-name',1],[],e,s,gg)
var bYE=_oz(z,101,e,s,gg)
_(eXE,bYE)
_(tWE,eXE)
_(oRE,tWE)
}
var cSE=_v()
_(cPE,cSE)
if(_oz(z,102,e,s,gg)){cSE.wxVkey=1
var oZE=_v()
_(cSE,oZE)
var x1E=function(f3E,o2E,c4E,gg){
var o6E=_mz(z,'view',['class',105,'data-name',1],[],f3E,o2E,gg)
var c7E=_oz(z,107,f3E,o2E,gg)
_(o6E,c7E)
_(c4E,o6E)
return c4E
}
oZE.wxXCkey=2
_2z(z,103,x1E,e,s,gg,oZE,'item','index','index')
}
hQE.wxXCkey=1
oRE.wxXCkey=1
cSE.wxXCkey=1
_(bSD,cPE)
}
var o8E=_n('view')
_rz(z,o8E,'class',108,e,s,gg)
var a0E=_n('view')
_rz(z,a0E,'class',109,e,s,gg)
var bCF=_n('view')
_rz(z,bCF,'class',110,e,s,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,111,e,s,gg)){oDF.wxVkey=1
var oFF=_mz(z,'text',['class',112,'data-name',1,'style',2],[],e,s,gg)
var hIF=_n('text')
_rz(z,hIF,'class',115,e,s,gg)
var oJF=_oz(z,116,e,s,gg)
_(hIF,oJF)
_(oFF,hIF)
var cKF=_n('text')
_rz(z,cKF,'class',117,e,s,gg)
var oLF=_oz(z,118,e,s,gg)
_(cKF,oLF)
_(oFF,cKF)
var lMF=_n('text')
_rz(z,lMF,'class',119,e,s,gg)
var aNF=_oz(z,120,e,s,gg)
_(lMF,aNF)
_(oFF,lMF)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,121,e,s,gg)){fGF.wxVkey=1
var tOF=_n('text')
_rz(z,tOF,'class',122,e,s,gg)
var ePF=_oz(z,123,e,s,gg)
_(tOF,ePF)
_(fGF,tOF)
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,124,e,s,gg)){cHF.wxVkey=1
var bQF=_n('text')
_rz(z,bQF,'class',125,e,s,gg)
var oRF=_oz(z,126,e,s,gg)
_(bQF,oRF)
_(cHF,bQF)
}
fGF.wxXCkey=1
cHF.wxXCkey=1
_(oDF,oFF)
}
var xEF=_v()
_(bCF,xEF)
if(_oz(z,127,e,s,gg)){xEF.wxVkey=1
var xSF=_v()
_(xEF,xSF)
if(_oz(z,128,e,s,gg)){xSF.wxVkey=1
var oTF=_n('view')
_rz(z,oTF,'class',129,e,s,gg)
var fUF=_oz(z,130,e,s,gg)
_(oTF,fUF)
_(xSF,oTF)
}
else{xSF.wxVkey=2
var cVF=_n('view')
_rz(z,cVF,'class',131,e,s,gg)
var hWF=_oz(z,132,e,s,gg)
_(cVF,hWF)
_(xSF,cVF)
}
xSF.wxXCkey=1
}
oDF.wxXCkey=1
xEF.wxXCkey=1
_(a0E,bCF)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,133,e,s,gg)){tAF.wxVkey=1
var oXF=_n('view')
_rz(z,oXF,'class',134,e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,135,e,s,gg)){cYF.wxVkey=1
var l1F=_mz(z,'view',['class',136,'data-name',1,'style',2],[],e,s,gg)
var a2F=_oz(z,139,e,s,gg)
_(l1F,a2F)
_(cYF,l1F)
}
var oZF=_v()
_(oXF,oZF)
if(_oz(z,140,e,s,gg)){oZF.wxVkey=1
var t3F=_mz(z,'view',['class',141,'data-name',1],[],e,s,gg)
var e4F=_oz(z,143,e,s,gg)
_(t3F,e4F)
_(oZF,t3F)
}
cYF.wxXCkey=1
oZF.wxXCkey=1
_(tAF,oXF)
}
var eBF=_v()
_(a0E,eBF)
if(_oz(z,144,e,s,gg)){eBF.wxVkey=1
var b5F=_n('view')
_rz(z,b5F,'class',145,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,146,e,s,gg)){o6F.wxVkey=1
var o8F=_mz(z,'view',['class',147,'data-name',1],[],e,s,gg)
var f9F=_oz(z,149,e,s,gg)
_(o8F,f9F)
_(o6F,o8F)
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,150,e,s,gg)){x7F.wxVkey=1
var c0F=_mz(z,'view',['class',151,'data-name',1],[],e,s,gg)
var hAG=_oz(z,153,e,s,gg)
_(c0F,hAG)
_(x7F,c0F)
}
o6F.wxXCkey=1
x7F.wxXCkey=1
_(eBF,b5F)
}
tAF.wxXCkey=1
eBF.wxXCkey=1
_(o8E,a0E)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,154,e,s,gg)){l9E.wxVkey=1
var oBG=_n('view')
_rz(z,oBG,'class',155,e,s,gg)
var oDG=_mz(z,'view',['catchtap',156,'class',1,'data-item',2,'data-name',3],[],e,s,gg)
var lEG=_mz(z,'image',['class',160,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(oDG,lEG)
_(oBG,oDG)
var aFG=_mz(z,'view',['class',164,'data-name',1,'style',2],[],e,s,gg)
var tGG=_oz(z,167,e,s,gg)
_(aFG,tGG)
_(oBG,aFG)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,168,e,s,gg)){cCG.wxVkey=1
var eHG=_n('view')
_rz(z,eHG,'class',169,e,s,gg)
_(cCG,eHG)
}
cCG.wxXCkey=1
_(l9E,oBG)
}
else{l9E.wxVkey=2
var bIG=_n('view')
_rz(z,bIG,'class',170,e,s,gg)
var xKG=_mz(z,'view',['class',171,'data-name',1],[],e,s,gg)
var oLG=_oz(z,173,e,s,gg)
_(xKG,oLG)
_(bIG,xKG)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,174,e,s,gg)){oJG.wxVkey=1
var fMG=_n('view')
_rz(z,fMG,'class',175,e,s,gg)
_(oJG,fMG)
}
oJG.wxXCkey=1
_(l9E,bIG)
}
l9E.wxXCkey=1
_(tQD,o8E)
eRD.wxXCkey=1
bSD.wxXCkey=1
_(o4C,tQD)
_(r,o4C)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx35_XC_0_5()
var hOG=_n('view')
_rz(z,hOG,'class',0,e,s,gg)
var oPG=_n('view')
_rz(z,oPG,'class',1,e,s,gg)
var tUG=_mz(z,'image',['class',2,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(oPG,tUG)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,6,e,s,gg)){cQG.wxVkey=1
var eVG=_n('view')
_rz(z,eVG,'class',7,e,s,gg)
var bWG=_mz(z,'view',['class',8,'data-name',1],[],e,s,gg)
var oXG=_oz(z,10,e,s,gg)
_(bWG,oXG)
_(eVG,bWG)
_(cQG,eVG)
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,11,e,s,gg)){oRG.wxVkey=1
var xYG=_n('view')
_rz(z,xYG,'class',12,e,s,gg)
var oZG=_mz(z,'view',['class',13,'data-name',1],[],e,s,gg)
var f1G=_n('view')
var c2G=_oz(z,15,e,s,gg)
_(f1G,c2G)
_(oZG,f1G)
var h3G=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(oZG,h3G)
var o4G=_n('view')
var c5G=_oz(z,18,e,s,gg)
_(o4G,c5G)
_(oZG,o4G)
_(xYG,oZG)
_(oRG,xYG)
}
var lSG=_v()
_(oPG,lSG)
if(_oz(z,19,e,s,gg)){lSG.wxVkey=1
var o6G=_mz(z,'image',['class',20,'mode',1,'src',2],[],e,s,gg)
_(lSG,o6G)
}
var aTG=_v()
_(oPG,aTG)
if(_oz(z,23,e,s,gg)){aTG.wxVkey=1
var l7G=_mz(z,'view',['class',24,'data-name',1],[],e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',26,e,s,gg)
var t9G=_oz(z,27,e,s,gg)
_(a8G,t9G)
_(l7G,a8G)
_(aTG,l7G)
}
cQG.wxXCkey=1
oRG.wxXCkey=1
lSG.wxXCkey=1
aTG.wxXCkey=1
_(hOG,oPG)
var e0G=_n('view')
_rz(z,e0G,'class',28,e,s,gg)
var hGH=_mz(z,'view',['class',29,'data-name',1],[],e,s,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,31,e,s,gg)){oHH.wxVkey=1
var oJH=_mz(z,'image',['class',32,'mode',1,'src',2],[],e,s,gg)
_(oHH,oJH)
}
var cIH=_v()
_(hGH,cIH)
if(_oz(z,35,e,s,gg)){cIH.wxVkey=1
var lKH=_n('text')
_rz(z,lKH,'class',36,e,s,gg)
var aLH=_oz(z,37,e,s,gg)
_(lKH,aLH)
_(cIH,lKH)
}
var tMH=_oz(z,38,e,s,gg)
_(hGH,tMH)
oHH.wxXCkey=1
cIH.wxXCkey=1
_(e0G,hGH)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,39,e,s,gg)){bAH.wxVkey=1
var eNH=_n('view')
_rz(z,eNH,'class',40,e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,41,e,s,gg)){bOH.wxVkey=1
var oPH=_n('view')
_rz(z,oPH,'class',42,e,s,gg)
var xQH=_mz(z,'view',['class',43,'data-name',1],[],e,s,gg)
var oRH=_mz(z,'image',['class',45,'mode',1,'src',2],[],e,s,gg)
_(xQH,oRH)
var fSH=_n('text')
_rz(z,fSH,'class',48,e,s,gg)
var cTH=_oz(z,49,e,s,gg)
_(fSH,cTH)
_(xQH,fSH)
_(oPH,xQH)
_(bOH,oPH)
}
bOH.wxXCkey=1
_(bAH,eNH)
}
var oBH=_v()
_(e0G,oBH)
if(_oz(z,50,e,s,gg)){oBH.wxVkey=1
var hUH=_n('view')
_rz(z,hUH,'class',51,e,s,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,52,e,s,gg)){oVH.wxVkey=1
var oXH=_n('view')
_rz(z,oXH,'class',53,e,s,gg)
var lYH=_mz(z,'view',['class',54,'data-name',1],[],e,s,gg)
var aZH=_oz(z,56,e,s,gg)
_(lYH,aZH)
_(oXH,lYH)
_(oVH,oXH)
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,57,e,s,gg)){cWH.wxVkey=1
var t1H=_v()
_(cWH,t1H)
var e2H=function(o4H,b3H,x5H,gg){
var f7H=_mz(z,'view',['class',60,'data-name',1],[],o4H,b3H,gg)
var c8H=_oz(z,62,o4H,b3H,gg)
_(f7H,c8H)
_(x5H,f7H)
return x5H
}
t1H.wxXCkey=2
_2z(z,58,e2H,e,s,gg,t1H,'item','index','index')
}
oVH.wxXCkey=1
cWH.wxXCkey=1
_(oBH,hUH)
}
var xCH=_v()
_(e0G,xCH)
if(_oz(z,63,e,s,gg)){xCH.wxVkey=1
var h9H=_n('view')
_rz(z,h9H,'class',64,e,s,gg)
var o0H=_n('view')
_rz(z,o0H,'class',65,e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,66,e,s,gg)){cAI.wxVkey=1
var lCI=_mz(z,'view',['class',67,'data-name',1],[],e,s,gg)
var aDI=_mz(z,'image',['class',69,'mode',1,'src',2],[],e,s,gg)
_(lCI,aDI)
var tEI=_oz(z,72,e,s,gg)
_(lCI,tEI)
_(cAI,lCI)
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,73,e,s,gg)){oBI.wxVkey=1
var eFI=_mz(z,'view',['class',74,'data-name',1],[],e,s,gg)
var bGI=_mz(z,'image',['class',76,'mode',1,'src',2],[],e,s,gg)
_(eFI,bGI)
var oHI=_oz(z,79,e,s,gg)
_(eFI,oHI)
_(oBI,eFI)
}
cAI.wxXCkey=1
oBI.wxXCkey=1
_(h9H,o0H)
_(xCH,h9H)
}
var oDH=_v()
_(e0G,oDH)
if(_oz(z,80,e,s,gg)){oDH.wxVkey=1
var xII=_n('view')
_rz(z,xII,'class',81,e,s,gg)
var oJI=_n('view')
_rz(z,oJI,'class',82,e,s,gg)
var fKI=_n('view')
_rz(z,fKI,'class',83,e,s,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,84,e,s,gg)){cLI.wxVkey=1
var oNI=_mz(z,'text',['class',85,'data-name',1],[],e,s,gg)
var oPI=_n('text')
_rz(z,oPI,'class',87,e,s,gg)
var lQI=_oz(z,88,e,s,gg)
_(oPI,lQI)
_(oNI,oPI)
var aRI=_n('text')
_rz(z,aRI,'class',89,e,s,gg)
var tSI=_oz(z,90,e,s,gg)
_(aRI,tSI)
_(oNI,aRI)
var eTI=_n('text')
_rz(z,eTI,'class',91,e,s,gg)
var bUI=_oz(z,92,e,s,gg)
_(eTI,bUI)
_(oNI,eTI)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,93,e,s,gg)){cOI.wxVkey=1
var oVI=_n('text')
_rz(z,oVI,'class',94,e,s,gg)
var xWI=_oz(z,95,e,s,gg)
_(oVI,xWI)
_(cOI,oVI)
}
cOI.wxXCkey=1
_(cLI,oNI)
}
var hMI=_v()
_(fKI,hMI)
if(_oz(z,96,e,s,gg)){hMI.wxVkey=1
var oXI=_v()
_(hMI,oXI)
if(_oz(z,97,e,s,gg)){oXI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'class',98,e,s,gg)
var cZI=_oz(z,99,e,s,gg)
_(fYI,cZI)
_(oXI,fYI)
}
else{oXI.wxVkey=2
var h1I=_n('view')
_rz(z,h1I,'class',100,e,s,gg)
var o2I=_oz(z,101,e,s,gg)
_(h1I,o2I)
_(oXI,h1I)
}
oXI.wxXCkey=1
}
cLI.wxXCkey=1
hMI.wxXCkey=1
_(oJI,fKI)
_(xII,oJI)
var c3I=_n('view')
_rz(z,c3I,'class',102,e,s,gg)
var l5I=_mz(z,'view',['class',103,'data-name',1],[],e,s,gg)
var a6I=_n('text')
_rz(z,a6I,'class',105,e,s,gg)
var t7I=_oz(z,106,e,s,gg)
_(a6I,t7I)
_(l5I,a6I)
_(c3I,l5I)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,107,e,s,gg)){o4I.wxVkey=1
var e8I=_n('view')
_rz(z,e8I,'class',108,e,s,gg)
_(o4I,e8I)
}
o4I.wxXCkey=1
_(xII,c3I)
_(oDH,xII)
}
var fEH=_v()
_(e0G,fEH)
if(_oz(z,109,e,s,gg)){fEH.wxVkey=1
var b9I=_n('view')
_rz(z,b9I,'class',110,e,s,gg)
var o0I=_n('view')
_rz(z,o0I,'class',111,e,s,gg)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,112,e,s,gg)){xAJ.wxVkey=1
var oBJ=_n('view')
_rz(z,oBJ,'class',113,e,s,gg)
var fCJ=_oz(z,114,e,s,gg)
_(oBJ,fCJ)
_(xAJ,oBJ)
}
xAJ.wxXCkey=1
_(b9I,o0I)
var cDJ=_n('view')
_rz(z,cDJ,'class',115,e,s,gg)
var hEJ=_mz(z,'view',['class',116,'data-name',1],[],e,s,gg)
var oFJ=_n('text')
_rz(z,oFJ,'class',118,e,s,gg)
var cGJ=_oz(z,119,e,s,gg)
_(oFJ,cGJ)
_(hEJ,oFJ)
_(cDJ,hEJ)
_(b9I,cDJ)
_(fEH,b9I)
}
var cFH=_v()
_(e0G,cFH)
if(_oz(z,120,e,s,gg)){cFH.wxVkey=1
var oHJ=_n('view')
_rz(z,oHJ,'class',121,e,s,gg)
var lIJ=_n('view')
_rz(z,lIJ,'class',122,e,s,gg)
var aJJ=_oz(z,123,e,s,gg)
_(lIJ,aJJ)
_(oHJ,lIJ)
_(cFH,oHJ)
}
bAH.wxXCkey=1
oBH.wxXCkey=1
xCH.wxXCkey=1
oDH.wxXCkey=1
fEH.wxXCkey=1
cFH.wxXCkey=1
_(hOG,e0G)
_(r,hOG)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["explain"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var b=x[5]+':explain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'data-name',1],[],e,s,gg)
var oD=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(xC,oD)
var fE=_n('view')
var cF=_oz(z,6,e,s,gg)
_(fE,cF)
_(xC,fE)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var b=x[5]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,8,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'text',['class',9,'data-name',1],[],e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',11,e,s,gg)
var fE=_oz(z,12,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('text')
_rz(z,cF,'class',13,e,s,gg)
var hG=_oz(z,14,e,s,gg)
_(cF,hG)
_(xC,cF)
var oH=_mz(z,'text',['class',15,'style',1],[],e,s,gg)
var cI=_oz(z,17,e,s,gg)
_(oH,cI)
_(xC,oH)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var b=x[5]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',19,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('text')
var oJ=_oz(z,22,cF,fE,gg)
_(cI,oJ)
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,20,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var eLJ=_n('view')
_rz(z,eLJ,'class',23,e,s,gg)
var bMJ=_n('view')
_rz(z,bMJ,'class',24,e,s,gg)
var oNJ=_n('view')
_rz(z,oNJ,'class',25,e,s,gg)
var xOJ=_mz(z,'image',['class',26,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(oNJ,xOJ)
_(bMJ,oNJ)
var oPJ=_mz(z,'text',['class',30,'data-name',1],[],e,s,gg)
var fQJ=_oz(z,32,e,s,gg)
_(oPJ,fQJ)
_(bMJ,oPJ)
var cRJ=_v()
_(bMJ,cRJ)
var hSJ=_oz(z,34,e,s,gg)
var oTJ=_gd(x[5],hSJ,e_,d_)
if(oTJ){
var cUJ=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
cRJ.wxXCkey=3
oTJ(cUJ,cUJ,cRJ,gg)
gg.f=cur_globalf
}
else _w(hSJ,x[5],30,18)
_(eLJ,bMJ)
var oVJ=_n('view')
_rz(z,oVJ,'class',35,e,s,gg)
var lWJ=_mz(z,'view',['class',36,'data-name',1],[],e,s,gg)
var aXJ=_oz(z,38,e,s,gg)
_(lWJ,aXJ)
_(oVJ,lWJ)
var tYJ=_v()
_(oVJ,tYJ)
var eZJ=_oz(z,40,e,s,gg)
var b1J=_gd(x[5],eZJ,e_,d_)
if(b1J){
var o2J=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
tYJ.wxXCkey=3
b1J(o2J,o2J,tYJ,gg)
gg.f=cur_globalf
}
else _w(eZJ,x[5],36,18)
var x3J=_n('view')
_rz(z,x3J,'class',41,e,s,gg)
var o4J=_n('view')
_rz(z,o4J,'class',42,e,s,gg)
var f5J=_v()
_(o4J,f5J)
var c6J=_oz(z,44,e,s,gg)
var h7J=_gd(x[5],c6J,e_,d_)
if(h7J){
var o8J=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
f5J.wxXCkey=3
h7J(o8J,o8J,f5J,gg)
gg.f=cur_globalf
}
else _w(c6J,x[5],39,22)
_(x3J,o4J)
var c9J=_n('view')
_rz(z,c9J,'class',45,e,s,gg)
var lAK=_n('view')
_rz(z,lAK,'class',46,e,s,gg)
var aBK=_oz(z,47,e,s,gg)
_(lAK,aBK)
_(c9J,lAK)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,48,e,s,gg)){o0J.wxVkey=1
var tCK=_n('view')
_rz(z,tCK,'class',49,e,s,gg)
_(o0J,tCK)
}
o0J.wxXCkey=1
_(x3J,c9J)
_(oVJ,x3J)
_(eLJ,oVJ)
_(r,eLJ)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["explain"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':explain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'data-name',1],[],e,s,gg)
var oD=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(xC,oD)
var fE=_n('view')
var cF=_oz(z,6,e,s,gg)
_(fE,cF)
_(xC,fE)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["rank"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':rank'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,8,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',9,e,s,gg)
var oD=_mz(z,'view',['class',10,'data-name',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',12,e,s,gg)
var cF=_mz(z,'image',['class',13,'mode',1,'src',2],[],e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('text')
_rz(z,hG,'class',16,e,s,gg)
var oH=_oz(z,17,e,s,gg)
_(hG,oH)
_(oD,hG)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',19,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('text')
var oJ=_oz(z,22,cF,fE,gg)
_(cI,oJ)
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,20,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,24,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'text',['class',25,'data-name',1],[],e,s,gg)
var cF=_n('text')
_rz(z,cF,'class',27,e,s,gg)
var hG=_oz(z,28,e,s,gg)
_(cF,hG)
_(xC,cF)
var oH=_n('text')
_rz(z,oH,'class',29,e,s,gg)
var cI=_oz(z,30,e,s,gg)
_(oH,cI)
_(xC,oH)
var oJ=_n('text')
_rz(z,oJ,'class',31,e,s,gg)
var lK=_oz(z,32,e,s,gg)
_(oJ,lK)
_(xC,oJ)
var oD=_v()
_(xC,oD)
if(_oz(z,33,e,s,gg)){oD.wxVkey=1
var aL=_n('text')
_rz(z,aL,'class',34,e,s,gg)
var tM=_oz(z,35,e,s,gg)
_(aL,tM)
_(oD,aL)
}
var fE=_v()
_(xC,fE)
if(_oz(z,36,e,s,gg)){fE.wxVkey=1
var eN=_n('text')
_rz(z,eN,'class',37,e,s,gg)
var bO=_oz(z,38,e,s,gg)
_(eN,bO)
_(fE,eN)
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["priceLow"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':priceLow'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,40,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'view',['class',41,'data-name',1],[],e,s,gg)
var fE=_mz(z,'image',['class',43,'mode',1,'src',2],[],e,s,gg)
_(oD,fE)
var cF=_oz(z,46,e,s,gg)
_(oD,cF)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,47,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'view',['class',48,'data-name',1],[],e,s,gg)
var oH=_mz(z,'image',['class',50,'mode',1,'src',2],[],e,s,gg)
_(hG,oH)
var cI=_n('text')
var oJ=_oz(z,53,e,s,gg)
_(cI,oJ)
_(hG,cI)
_(xC,hG)
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["cart-btn"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':cart-btn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',55,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,56,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',57,e,s,gg)
_(xC,oD)
}
var fE=_mz(z,'view',['catchtap',58,'class',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,60,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'image',['class',61,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(cF,hG)
}
cF.wxXCkey=1
_(oB,fE)
var oH=_n('view')
_rz(z,oH,'class',65,e,s,gg)
var cI=_n('text')
_rz(z,cI,'class',66,e,s,gg)
var oJ=_oz(z,67,e,s,gg)
_(cI,oJ)
_(oH,cI)
_(oB,oH)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["cart-btn2"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':cart-btn2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',69,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,70,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',71,e,s,gg)
_(xC,oD)
}
var fE=_n('text')
_rz(z,fE,'class',72,e,s,gg)
var cF=_oz(z,73,e,s,gg)
_(fE,cF)
_(oB,fE)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var bEK=_n('view')
_rz(z,bEK,'class',74,e,s,gg)
var oFK=_n('view')
_rz(z,oFK,'class',75,e,s,gg)
var xGK=_n('view')
_rz(z,xGK,'class',76,e,s,gg)
var oHK=_mz(z,'image',['class',77,'data-name',1,'mode',2,'src',3],[],e,s,gg)
_(xGK,oHK)
_(oFK,xGK)
var fIK=_mz(z,'text',['class',81,'data-name',1],[],e,s,gg)
var cJK=_oz(z,83,e,s,gg)
_(fIK,cJK)
_(oFK,fIK)
var hKK=_v()
_(oFK,hKK)
var oLK=_oz(z,85,e,s,gg)
var cMK=_gd(x[6],oLK,e_,d_)
if(cMK){
var oNK=_1z(z,84,e,s,gg) || {}
var cur_globalf=gg.f
hKK.wxXCkey=3
cMK(oNK,oNK,hKK,gg)
gg.f=cur_globalf
}
else _w(oLK,x[6],82,18)
_(bEK,oFK)
var lOK=_n('view')
_rz(z,lOK,'class',86,e,s,gg)
var eRK=_mz(z,'view',['class',87,'data-name',1],[],e,s,gg)
var bSK=_oz(z,89,e,s,gg)
_(eRK,bSK)
_(lOK,eRK)
var oTK=_v()
_(lOK,oTK)
var xUK=_oz(z,91,e,s,gg)
var oVK=_gd(x[6],xUK,e_,d_)
if(oVK){
var fWK=_1z(z,90,e,s,gg) || {}
var cur_globalf=gg.f
oTK.wxXCkey=3
oVK(fWK,fWK,oTK,gg)
gg.f=cur_globalf
}
else _w(xUK,x[6],88,18)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,92,e,s,gg)){aPK.wxVkey=1
var cXK=_mz(z,'view',['class',93,'style',1],[],e,s,gg)
var oZK=_v()
_(cXK,oZK)
var c1K=_oz(z,96,e,s,gg)
var o2K=_gd(x[6],c1K,e_,d_)
if(o2K){
var l3K=_1z(z,95,e,s,gg) || {}
var cur_globalf=gg.f
oZK.wxXCkey=3
o2K(l3K,l3K,oZK,gg)
gg.f=cur_globalf
}
else _w(c1K,x[6],90,20)
var a4K=_v()
_(cXK,a4K)
var t5K=_oz(z,98,e,s,gg)
var e6K=_gd(x[6],t5K,e_,d_)
if(e6K){
var b7K=_1z(z,97,e,s,gg) || {}
var cur_globalf=gg.f
a4K.wxXCkey=3
e6K(b7K,b7K,a4K,gg)
gg.f=cur_globalf
}
else _w(t5K,x[6],91,20)
var hYK=_v()
_(cXK,hYK)
if(_oz(z,99,e,s,gg)){hYK.wxVkey=1
var o8K=_v()
_(hYK,o8K)
var x9K=_oz(z,101,e,s,gg)
var o0K=_gd(x[6],x9K,e_,d_)
if(o0K){
var fAL=_1z(z,100,e,s,gg) || {}
var cur_globalf=gg.f
o8K.wxXCkey=3
o0K(fAL,fAL,o8K,gg)
gg.f=cur_globalf
}
else _w(x9K,x[6],94,12)
}
else{hYK.wxVkey=2
var cBL=_v()
_(hYK,cBL)
var hCL=_oz(z,103,e,s,gg)
var oDL=_gd(x[6],hCL,e_,d_)
if(oDL){
var cEL=_1z(z,102,e,s,gg) || {}
var cur_globalf=gg.f
cBL.wxXCkey=3
oDL(cEL,cEL,cBL,gg)
gg.f=cur_globalf
}
else _w(hCL,x[6],97,28)
}
hYK.wxXCkey=1
_(aPK,cXK)
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,104,e,s,gg)){tQK.wxVkey=1
var oFL=_n('view')
_rz(z,oFL,'class',105,e,s,gg)
var lGL=_n('view')
_rz(z,lGL,'class',106,e,s,gg)
var aHL=_v()
_(lGL,aHL)
var tIL=_oz(z,108,e,s,gg)
var eJL=_gd(x[6],tIL,e_,d_)
if(eJL){
var bKL=_1z(z,107,e,s,gg) || {}
var cur_globalf=gg.f
aHL.wxXCkey=3
eJL(bKL,bKL,aHL,gg)
gg.f=cur_globalf
}
else _w(tIL,x[6],101,22)
var oLL=_v()
_(lGL,oLL)
var xML=_oz(z,110,e,s,gg)
var oNL=_gd(x[6],xML,e_,d_)
if(oNL){
var fOL=_1z(z,109,e,s,gg) || {}
var cur_globalf=gg.f
oLL.wxXCkey=3
oNL(fOL,fOL,oLL,gg)
gg.f=cur_globalf
}
else _w(xML,x[6],102,22)
_(oFL,lGL)
var cPL=_n('view')
_rz(z,cPL,'class',111,e,s,gg)
var hQL=_v()
_(cPL,hQL)
var oRL=_oz(z,113,e,s,gg)
var cSL=_gd(x[6],oRL,e_,d_)
if(cSL){
var oTL=_1z(z,112,e,s,gg) || {}
var cur_globalf=gg.f
hQL.wxXCkey=3
cSL(oTL,oTL,hQL,gg)
gg.f=cur_globalf
}
else _w(oRL,x[6],105,22)
_(oFL,cPL)
_(tQK,oFL)
}
aPK.wxXCkey=1
tQK.wxXCkey=1
_(bEK,lOK)
_(r,bEK)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/customization/index.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/customization/index.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/customization/index.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/customization/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/customizer/index.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/customizer/index.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/customizer/index.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/customizer/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/index.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/index.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/index.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/normal/normal.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/normal/normal.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/normal/normal.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/normal/normal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/push/push.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/push/push.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/push/push.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/push/push.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/replayNormal/replayNormal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/mktshelves/legaocards/customization/index.wxss'] = setCssToHead([".",[1],"wrap{background:#fff;border-radius:",[0,16],";box-sizing:border-box;margin:0 auto;padding:",[0,15],";width:",[0,702],"}\n.",[1],"tag-wrap,.",[1],"wrap{display:flex;overflow:hidden}\n.",[1],"tag-wrap{flex-direction:row;flex-wrap:wrap;margin:",[0,8]," 0 0;max-height:",[0,72],"}\n.",[1],"tag-wrap wx-text{border:",[0,1]," solid #dde4ee;border-radius:",[0,4],";color:#5678a8;font-size:",[0,20],";font-weight:400;line-height:",[0,24],";margin-bottom:",[0,8],";margin-right:",[0,8],";overflow:hidden;padding:",[0,4],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"normal-btn{background:linear-gradient(90deg,#ff6a00,#f40b7c);border-radius:",[0,30],";color:#fff;font-size:",[0,26],";font-weight:400;height:",[0,54],";letter-spacing:",[0,0],";line-height:",[0,54],";text-align:center;width:",[0,147],"}\n.",[1],"w-left{border-radius:",[0,6]," ",[0,6]," ",[0,6]," ",[0,6],";flex-shrink:0;min-height:",[0,200],";overflow:hidden;position:relative;width:",[0,200],"}\n.",[1],"w-right{display:flex;flex:1;flex-direction:column;overflow:hidden;padding-left:",[0,16],"}\n.",[1],"abs{display:inline-flex;position:absolute}\n.",[1],"live{background:linear-gradient(-90deg,#ff001b,#f60);bottom:0;color:#fff;font-size:",[0,20],";height:",[0,32],";justify-content:center;left:0;letter-spacing:0;line-height:",[0,40],";text-align:center;width:100%}\n.",[1],"live,.",[1],"live wx-view{align-items:center;display:inline-flex}\n.",[1],"playing{display:inline-flex;height:",[0,20],";margin-right:",[0,5],";width:",[0,20],"}\n.",[1],"productimage_wrap{background:linear-gradient(0deg,rgba(175,209,242,.52),rgba(219,237,255,0) 48%);border-radius:",[0,8],";height:100%;max-height:",[0,240],";overflow:hidden;position:relative;width:100%}\n.",[1],"productimage{left:0;margin:auto;max-height:100%;object-fit:contain;right:0;width:100%}\n.",[1],"productimage,.",[1],"recommendicon{display:inline-flex;position:absolute;top:0}\n.",[1],"recommendicon{border-radius:",[0,0],"!important;height:",[0,60],";right:",[0,20],";width:",[0,50],"}\n.",[1],"leftCorner{background:#333;border-radius:",[0,8]," 0 ",[0,8]," 0;box-sizing:border-box;color:#fff;font-size:",[0,20],";justify-content:center;left:0;line-height:",[0,24],";min-width:",[0,36],";padding:",[0,4]," ",[0,6],";text-align:center;top:0}\n.",[1],"producttitle{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#111;display:-webkit-box;flex-shrink:0;font-size:",[0,30],";font-weight:500;line-height:",[0,38],";max-height:",[0,78],";overflow:hidden;text-align:left;white-space:normal}\n.",[1],"foot{align-items:flex-end;display:flex;flex:1;justify-content:space-between}\n.",[1],"f-left{flex-direction:column}\n.",[1],"f-right{flex-shrink:0;position:relative}\n.",[1],"card_price{align-items:center;display:flex;position:relative}\n.",[1],"card_price .",[1],"card_price_unit{font-size:",[0,20],";height:",[0,26],";letter-spacing:",[0,-.35],";line-height:",[0,26],";min-width:",[0,18],"}\n.",[1],"card_price .",[1],"card_price_unit,.",[1],"card_price_start{color:#f80056;display:inline-block;font-weight:500;text-align:center}\n.",[1],"card_price_start{font-size:",[0,18],";height:",[0,22],";line-height:",[0,22],";min-width:",[0,22],";transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"card_price_start.",[1],"market-price{color:#8a4e35;font-size:",[0,18],";font-weight:400;line-height:",[0,20],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_small{font-size:",[0,36],"}\n.",[1],"card_price .",[1],"card_price_originPrice{color:#999!important;font-size:",[0,22],";font-weight:400;height:",[0,24],";letter-spacing:",[0,0],";line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_priceText{color:#f80056;font-size:",[0,40],";font-weight:600;height:",[0,38],";letter-spacing:",[0,-.58],";line-height:",[0,38],";margin:0 ",[0,3],"}\n.",[1],"card_btn_title{color:#fff;display:inline-block;font-size:",[0,24],";font-weight:700;letter-spacing:0;line-height:1;margin-left:",[0,15],"}\n.",[1],"card_btn_disabled{z-index:1}\n.",[1],"card_btn_unit{background-image:none!important;font-size:",[0,27],"!important;font-weight:700}\n.",[1],"card_btn_disabled{background-color:hsla(0,0%,100%,.5);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"b-left{display:flex}\n.",[1],"b-left,.",[1],"b-right{align-items:center;justify-content:center}\n.",[1],"b-right{background-image:url(https://images3.c-ctrip.com/marketing/2023/12/live/icon_prize_box.png);background-position:50%;background-repeat:no-repeat;background-size:100% 100%;box-sizing:border-box;color:#fff;display:inline-flex;height:",[0,50],";line-height:",[0,50],";padding:0 ",[0,15],";position:relative;text-align:center}\n.",[1],"explain_normal{align-items:center;background:hsla(0,0%,100%,.9);bottom:",[0,16],";color:#333;display:flex;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;justify-content:space-between;left:50%;line-height:",[0,30],";padding:0 ",[0,8]," 0 ",[0,18],";position:absolute;transform:translateX(-50%);width:",[0,180],"}\n.",[1],"ask_textStatus,.",[1],"explain_normal{border-radius:",[0,44],";box-sizing:border-box;height:",[0,48],"}\n.",[1],"ask_textStatus{background:#fff;line-height:",[0,48],";margin-left:",[0,-18],";padding:0 ",[0,18],"}\n.",[1],"ask_message{flex:1;height:",[0,48],";line-height:",[0,48],";text-align:center}\n.",[1],"explanation_close .",[1],"ask_textStatus{background:hsla(0,0%,100%,.9);color:rgba(51,51,51,.5)}\n.",[1],"watchSlice.",[1],"explain_normal{background-color:#333333bb;color:#fff;padding:0 ",[0,20],";width:fit-content}\n.",[1],"watchSlice_icon{height:",[0,24],";margin-right:",[0,6],";width:",[0,24],"}\n.",[1],"saleoff_box{align-items:center;background:rgba(0,0,0,.5)!important;border-radius:",[0,8]," ",[0,8]," ",[0,8]," ",[0,8],";bottom:0;display:flex;justify-content:center;left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"saleoff_box .",[1],"saleoff_text{color:#fff;font-size:",[0,26],"}\n.",[1],"details-wrap{display:flex;flex-wrap:nowrap;margin-top:",[0,8],";overflow:hidden;white-space:nowrap;width:100%}\n.",[1],"details-wrap\x3ewx-text:nth-of-type(1){color:#333;font-size:",[0,22],"}\n.",[1],"details-wrap\x3ewx-text:nth-of-type(2)::before,.",[1],"details-wrap\x3ewx-text:nth-of-type(3)::before{background-color:#ddd;bottom:0;content:\x22\x22;height:",[0,20],";left:",[0,-8],";margin:auto;position:absolute;top:0;width:",[0,1],"}\n.",[1],"details-wrap\x3ewx-text{color:#555;font-size:",[0,22],";position:relative}\n.",[1],"details-wrap\x3ewx-text+wx-text{margin-left:",[0,16],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mktshelves/legaocards/customization/index.wxss:1:5428)",{path:"./pages/mktshelves/legaocards/customization/index.wxss"});__wxAppCode__['pages/mktshelves/legaocards/customizer/index.wxss'] = setCssToHead([".",[1],"mkt_sk_card_layout{display:inline-flex;flex-direction:column;height:100%;margin:0!important;padding:0!important;position:relative;width:100%}\n.",[1],"mkt_sk_card_left{background:url(\x22https://images3.c-ctrip.com/marketing/2023/03/sk/default.png\x22) 50% no-repeat;background-size:50%;border-radius:8px 8px 0 0;max-height:",[0,219],";overflow:hidden;position:relative;width:100%}\n.",[1],"mkt_sk_card_productimage{height:",[0,180],";width:100%}\n.",[1],"mkt_sk_card_position{display:inline-flex;left:0;position:absolute;top:",[0,0],"}\n.",[1],"mkt_sk_card_position_text{font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif!important;font-size:",[0,24],";min-width:auto!important;padding:0 ",[0,12],"!important;width:auto!important}\n.",[1],"mkt_sk_card_position_live,.",[1],"mkt_sk_card_position_text{background:#333;border-radius:",[0,14]," 0 ",[0,14]," 0!important;color:#fff;line-height:",[0,40],";text-align:center}\n.",[1],"mkt_sk_card_position_live{font-size:",[0,22],";justify-content:center;letter-spacing:0;min-width:",[0,122],";padding:",[0,3]," ",[0,6],"}\n.",[1],"mkt_sk_card_position_live,.",[1],"mkt_sk_card_position_live wx-view{align-items:center;display:inline-flex}\n.",[1],"mkt_sk_card_position_playing{display:inline-flex;height:12px;margin:0 ",[0,5],";transform:translateY(",[0,-3],");width:12px}\n.",[1],"mkt_sk_recommendicon{border-radius:",[0,0],"!important;display:inline-flex;height:",[0,60],";position:absolute;right:",[0,40],";top:0;width:",[0,50],"}\n.",[1],"mkt_sk_explanationbox{align-items:center;background:linear-gradient(-90deg,#ff001b,#f60);bottom:0;color:#fff;display:inline-flex;font-size:",[0,26],";justify-content:center;left:0;position:absolute;text-align:center}\n.",[1],"mkt_sk_explanation{height:",[0,32],";line-height:",[0,32],";width:100%}\n.",[1],"mkt_sk_explanationicon{background-size:",[0,24],";display:inline-flex;height:",[0,24],";margin-right:",[0,4],";width:",[0,24],"}\n.",[1],"mkt_sk_explanation_ing{font-size:",[0,20],"}\n.",[1],"mkt_sk_explanation_item{align-items:center;color:#fff;display:inline-flex;font-size:",[0,26],";justify-content:center;text-align:center}\n.",[1],"mkt_sk_explanation_askbox{background:rgba(0,0,0,.6);border-radius:",[0,44],";bottom:",[0,16],";height:",[0,48],";left:50%;line-height:",[0,60],";position:absolute;transform:translateX(-50%);width:",[0,128],"}\n.",[1],"mkt_sk_explanation_askbox_addMessage{background:#ddd!important;overflow:hidden;width:",[0,208],"!important}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_text{font-size:",[0,24],"}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_icon{background-image:url(\x22https://images3.c-ctrip.com/marketing/2023/03/sk/white-voicenew.png\x22)!important;background-size:",[0,24],";height:",[0,24],";margin-right:",[0,4],";margin-top:",[0,2],";width:",[0,24],"}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_textStatus{background:hsla(0,0%,100%,.9)!important}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_message,.",[1],"mkt_sk_explanation_askbox .",[1],"ask_textStatus{border:",[0,1]," solid transparent;border-radius:",[0,44],";color:#333!important;display:inline-flex;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif;font-size:",[0,24],";font-weight:500;height:100%;justify-content:center;line-height:",[0,47],";width:100%}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_message{background:transparent!important}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_textStatus{border-color:#ddd;color:rgba(51,51,51,.5)!important}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_message{border-color:transparent}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_icon,.",[1],"mkt_sk_explanation_close .",[1],"ask_text{opacity:.45!important}\n.",[1],"mkt_sk_explanation_saleoff_box{align-items:center;background:rgba(0,0,0,.5)!important;border-radius:",[0,8]," ",[0,8]," ",[0,8]," ",[0,8],";bottom:0;display:flex;justify-content:center;left:0;position:absolute;right:0;top:0}\n.",[1],"mkt_sk_explanation_saleoff_box .",[1],"saleoff_text{color:#fff;font-size:",[0,26],"}\n.",[1],"mkt_sk_card_right{display:flex;flex:1;flex-direction:column;justify-content:space-between;padding:",[0,4]," ",[0,8]," ",[0,8],"}\n.",[1],"mkt_sk_card_producttitle{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#111;display:-webkit-box;font-size:",[0,22],";font-weight:700;letter-spacing:-.17px;line-height:",[0,28],";margin-bottom:",[0,8],";max-height:",[0,68],";overflow:hidden;text-align:left}\n.",[1],"mkt_sk_card_producttitle .",[1],"mkt_sk_card_bigMktImg{display:inline-flex;height:15px;margin-right:2px;transform:translateY(2px)}\n.",[1],"mkt_sk_card_score_layout{align-items:center;display:flex;height:",[0,26],";line-height:",[0,26],";margin-bottom:",[0,8],"}\n.",[1],"mkt_sk_card_rangtag{height:",[0,32],"}\n.",[1],"mkt_sk_card_score,.",[1],"mkt_sk_card_score_unit{color:#0086f6;font-size:",[0,26],";font-weight:600}\n.",[1],"mkt_sk_card_commentsCount_icon{background:#ddd;height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_commentsCount_count{color:#666;font-size:",[0,22],";font-weight:300}\n.",[1],"mkt_sk_card_rangtag_box{align-items:center;display:inline-flex}\n.",[1],"mkt_sk_card_rangtag_beforeicon{background:#ddd;height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_rangtag_infobox{align-items:center;background:#ffeedf;border-radius:",[0,4],";display:flex;height:",[0,32],";padding-left:",[0,0],";padding-right:",[0,0],"}\n.",[1],"mkt_sk_card_rangtag_icon{display:inline-flex;height:",[0,32],";min-width:",[0,80],";width:",[0,32],"}\n.",[1],"mkt_sk_card_rangtag_text{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#673114;display:-webkit-box;font-size:",[0,20],";font-weight:500;font-weight:700;height:",[0,32],";line-height:",[0,32],";margin-right:",[0,4],";overflow:hidden;padding-left:",[0,2],";padding-right:",[0,6],";white-space:pre-wrap}\n.",[1],"mkt_sk_card_zoneName_box{align-items:center;display:inline-flex;margin-left:",[0,12],"}\n.",[1],"mkt_sk_card_zoneName_beforeicon{height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_zoneName_infobox{align-items:center;border-radius:",[0,4],";display:inline-flex;height:",[0,32],";padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"mkt_sk_card_zoneName_icon{display:inline-flex;height:",[0,24],";width:",[0,24],"}\n.",[1],"mkt_sk_card_zoneName_text{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#666;display:-webkit-box;font-size:",[0,22],";margin-right:",[0,4],";overflow:hidden;padding-left:",[0,4],"}\n.",[1],"mkt_sk_card_tuanTag{align-items:center;background-size:100% 100%;display:inline-flex;flex-wrap:wrap;height:",[0,32],";overflow:hidden}\n.",[1],"mkt_sk_card_tuanTagitem{align-items:center;background-image:linear-gradient(270deg,rgba(231,109,5,.2),rgba(255,163,58,.2));border-radius:",[0,4],";color:#f70;flex-direction:row;font-size:",[0,22],";height:",[0,32],";justify-content:center;line-height:",[0,34],";margin-right:",[0,8],";padding:0 ",[0,6],"}\n.",[1],"mkt_sk_card_taglist{display:flex;flex-wrap:wrap;height:",[0,32],";margin-bottom:",[0,8],";overflow:hidden}\n.",[1],"mkt_sk_card_tagitem{align-items:center;background:#f2f5f8;border-radius:2px;color:#5678a8;flex-direction:row;font-size:11px;height:",[0,32],";justify-content:center;line-height:",[0,34],";margin-right:",[0,7],";padding:0 4px}\n.",[1],"mkt_sk_card_productactivitytag{align-items:center;background-color:initial;background-image:linear-gradient(270deg,rgba(255,56,161,.9),rgba(255,129,85,.9));background-size:100% 100%;border-radius:",[0,4],";color:#fff;display:inline-flex;font-size:",[0,20],";font-weight:700;justify-content:center;margin-right:",[0,2],";padding:",[0,1]," ",[0,8],";text-align:center}\n.",[1],"mkt_sk_card_price_layout{align-items:flex-end;background:#fff0f5;border-radius:",[0,8],";display:flex;flex:1;height:",[0,50],";width:",[0,276],"}\n.",[1],"mkt_sk_card_price_wrap{flex:1;height:",[0,50],"!important;width:0}\n.",[1],"mkt_sk_card_priceText_wrap{align-items:center;display:flex;flex:1;height:100%;position:relative;width:0}\n.",[1],"mkt_sk_card_priceText_wrap .",[1],"mkt_sk_card_priceText_empty{color:#f80056!important;font-size:",[0,22],";font-weight:400;height:",[0,26],";line-height:",[0,26],";padding-left:",[0,8],"}\n.",[1],"mkt_sk_card_price_box{align-items:flex-end;display:flex;flex-direction:row}\n.",[1],"mkt_sk_card_price{align-items:center;display:flex;position:relative}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_unit{letter-spacing:",[0,-.35],";min-width:",[0,18],";padding-left:",[0,8],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_unit,.",[1],"mkt_sk_card_price_start{color:#f80056;display:inline-block;font-size:",[0,22],";font-weight:500;height:",[0,26],";line-height:",[0,26],";text-align:center}\n.",[1],"mkt_sk_card_price_start{letter-spacing:",[0,.35],";min-width:",[0,22],";transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_priceText{color:#f80056;font-size:",[0,40],";font-weight:600;height:",[0,48],";letter-spacing:",[0,-.54],";line-height:",[0,48],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_small{font-size:",[0,36],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_priceSuffix{color:#f02;display:inline-block;font-size:",[0,22],";font-weight:500;height:",[0,26],";letter-spacing:",[0,-.85],";line-height:",[0,26],";text-align:center;transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_originPrice{color:#999!important;font-size:",[0,22],";font-weight:400;height:",[0,24],";letter-spacing:",[0,0],";line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"mkt_sk_card_priceText_empty{color:#999!important;font-size:",[0,28],"!important}\n.",[1],"mkt_sk_card_custom_priceText{align-items:center;display:flex;height:100%!important;transform:translateY(",[0,1],");width:100%}\n.",[1],"mkt_sk_card_reducedPrice{align-items:center;border-radius:",[0,4],";display:flex;font-size:",[0,18],";height:",[0,24],";justify-content:center;overflow:hidden;width:max-content}\n.",[1],"mkt_sk_card_reduced_text{align-items:center;color:#f80056;display:flex;font-size:9px;line-height:",[0,24],";padding:",[0,0]," ",[0,10]," 0 ",[0,0],"}\n.",[1],"mkt_sk_card_discount_text{align-items:center;box-sizing:border-box;color:#f80056;display:flex;font-size:",[0,20],";height:",[0,24],";padding:0 ",[0,2]," 0 ",[0,0],"}\n.",[1],"mkt_sk_card_discount_icon{border-radius:50%;display:inline-flex;height:",[0,23],";margin-right:",[0,4],";width:",[0,23],"}\n.",[1],"mkt_sk_card_btn_box{align-items:center;background-image:url(\x22https://images3.c-ctrip.com/marketing/2023/12/live/icon_prize_box.png\x22);background-position:50%;background-repeat:no-repeat;background-size:100% 100%;color:#fff;display:inline-flex;height:",[0,50],";justify-content:center;line-height:",[0,50],";margin-left:",[0,0],";position:relative;right:",[0,8],";text-align:center;width:",[0,84],"}\n.",[1],"mkt_sk_card_btn_unit{font-size:13px;font-weight:700}\n.",[1],"mkt_sk_card_btn_title{color:#fff;display:inline-block;font-size:",[0,26],";letter-spacing:0;transform:translateX(",[0,10],") translateY(",[0,-2],")}\n.",[1],"mkt_sk_card_btn_disabled{background-color:hsla(0,0%,100%,.5);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"mkt_sk_card_price_layout .",[1],"mkt_sk_card_price_layout_empty{background:linear-gradient(90deg,#ff6a00,#f40b7c);border-radius:",[0,8],";color:#fff;display:flex;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif;font-size:",[0,26],";font-weight:400;height:",[0,50],";justify-content:center;letter-spacing:0;line-height:",[0,48],";width:",[0,276],"}\n.",[1],"mkt_sk_card_reducedPrice_layout{margin-bottom:",[0,8],"}\n.",[1],"foot{align-items:flex-start;display:flex;justify-content:space-between}\n.",[1],"f-left,.",[1],"foot{flex-direction:column}\n.",[1],"f-left{margin-bottom:",[0,6],"}\n.",[1],"f-right{flex-shrink:0;position:relative}\n.",[1],"normal-btn{background:linear-gradient(90deg,#ff6a00,#f40b7c);border-radius:",[0,8],";color:#fff;font-size:",[0,24],";font-weight:400;height:",[0,50],";letter-spacing:",[0,0],";line-height:",[0,50],";text-align:center;width:",[0,276],"}\n.",[1],"card_price{align-items:center;display:flex;position:relative}\n.",[1],"card_price .",[1],"card_price_unit{font-size:",[0,22],";font-weight:500;height:",[0,26],";letter-spacing:",[0,-.35],";line-height:",[0,26],";min-width:",[0,18],"}\n.",[1],"card_price .",[1],"card_price_unit,.",[1],"card_price_start{color:#f80056;display:inline-block;text-align:center}\n.",[1],"card_price_start{font-size:",[0,18],";height:",[0,22],";line-height:",[0,22],";min-width:",[0,22],";transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"card_price_start.",[1],"market-price{color:#8a4e35;font-size:",[0,18],";font-weight:400;line-height:",[0,20],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_small{font-size:",[0,36],"}\n.",[1],"card_price .",[1],"card_price_originPrice{color:#999!important;font-size:",[0,22],";font-weight:400;height:",[0,24],";letter-spacing:",[0,0],";line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_priceText{color:#f80056;font-size:",[0,36],";font-weight:600;height:",[0,38],";letter-spacing:",[0,-.58],";line-height:",[0,38],";margin:0 ",[0,3],"}\n.",[1],"card_btn_disabled{background-color:hsla(0,0%,100%,.5);bottom:0;left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"tag-wrap{display:flex;flex-direction:row;flex-wrap:wrap;max-height:",[0,72],";overflow:hidden}\n.",[1],"tag-wrap wx-text{border:",[0,1]," solid #5678a833;border-radius:",[0,4],";color:#5678a8;font-size:",[0,22],";font-weight:400;line-height:",[0,24],";margin-bottom:",[0,4],";margin-right:",[0,4],";overflow:hidden;padding:",[0,2]," ",[0,4],";text-overflow:ellipsis;white-space:nowrap}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mktshelves/legaocards/customizer/index.wxss:1:11619)",{path:"./pages/mktshelves/legaocards/customizer/index.wxss"});__wxAppCode__['pages/mktshelves/legaocards/index.wxss'] = setCssToHead([".",[1],"location-part{align-items:center;display:flex;position:relative}\n.",[1],"location-part .",[1],"city{align-items:center;display:inline-flex}\n.",[1],"location-part .",[1],"location-icon{height:",[0,20],";margin-right:",[0,6],";width:",[0,20],"}\n.",[1],"custom_simple_class{overflow:hidden}\n.",[1],"diyField_price{align-items:baseline;display:flex;transform:translateY(",[0,0],")}\n.",[1],"product-diy-left-verticle-line::after{background:#ddd;bottom:0;content:\x22 \x22;height:80%;left:0;margin:auto;position:absolute;top:0;width:1px}\n.",[1],"diyField_explainStatus{align-items:center;display:inline-flex;justify-content:center}\n.",[1],"diyField_explainStatus_statue3{opacity:.7}\n.",[1],"custom_marketPrice{text-decoration:line-through}\n.",[1],"product-diy-live-status{bottom:0;left:0;position:relative;right:0}\n.",[1],"product-diy-live-icon{display:inline-flex;height:",[0,20],";width:",[0,20],"}\n.",[1],"diyField_liveStatus{align-items:center;display:flex;justify-content:center}\n.",[1],"diyField_discount_box{align-items:center;display:inline-flex}\n.",[1],"product-diy-reduction-icon{display:inline-block;height:",[0,26],";margin:auto ",[0,2]," auto auto;vertical-align:bottom;width:",[0,26],"}\n.",[1],"custom_discount{border:",[0,1]," solid #ff001b;font-size:11px!important}\n.",[1],"custom_tags_list{display:flex;flex:1;height:100%;margin-left:",[0,1],";padding-left:",[0,2],"}\n.",[1],"price_count{display:inline-flex}\n.",[1],"custom_tags_item{transform:unset}\n.",[1],"product-diy-star-wrap{align-items:center;display:flex}\n.",[1],"product-diy-star-wrap .",[1],"diy-star{display:inline-block;height:auto;margin-left:0;vertical-align:middle;width:",[0,20],"}\n.",[1],"product-diy-location-icon{display:inline;height:auto;margin-right:",[0,4],";padding-left:",[0,12],";width:",[0,16],"}\n.",[1],"product-diy-zone-name{align-items:center;display:flex}\n.",[1],"product-diy-zone-name .",[1],"custom_zoneName{align-items:center;display:flex;padding-left:0;padding-left:0!important}\n.",[1],"custom_zoneName_content{border-bottom-left-radius:0!important;border-top-left-radius:0!important;margin-left:",[0,-3],"!important}\n.",[1],"product-diy-module-recommend-text{align-items:flex-start;display:flex;flex-direction:row;justify-content:flex-start;width:max-content!important}\n.",[1],"product-diy-module-recommend-text .",[1],"underline-bar{background-color:#0086f6;border-radius:",[0,4],";bottom:",[0,6],";height:",[0,8],";left:0;opacity:.16;position:absolute;width:100%}\n.",[1],"product-diy-module-recommend-text .",[1],"diy-recommend-text-main{position:relative}\n.",[1],"pnr-content{color:#666;display:flex;flex-direction:column;font-size:",[0,22],";letter-spacing:0;line-height:",[0,26],";overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"pnr-content .",[1],"col-wrap{align-items:center;display:flex;margin-bottom:",[0,8],";width:100%}\n.",[1],"pnr-conten .",[1],"col-wrap:last-child{align-items:center;display:flex;margin-bottom:0;width:100%}\n.",[1],"pnr-content .",[1],"before-icon{background:#f70;border-radius:50%;color:#fff;flex-shrink:0;height:",[0,26],";line-height:",[0,26],";opacity:1;text-align:center;width:",[0,26],"}\n.",[1],"pnr-content .",[1],"before-icon wx-div{font-size:",[0,18],"}\n.",[1],"pnr-content .",[1],"pnr-hs-subcontent{font-size:",[0,22],";overflow:hidden;padding-left:",[0,6],";position:relative;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"diyField_btnClick_time{background-color:#fff;border-radius:",[0,4]," ",[0,4]," ",[0,8]," ",[0,8],";color:#f02;font-size:",[0,20],";height:",[0,22],";line-height:",[0,22],";margin-bottom:",[0,2],";opacity:.9;text-align:center;width:calc(100% - 2px)}\n.",[1],"product-diy-rank-icon{display:inline-flex;height:16px;margin-right:",[0,0],"}\n.",[1],"product_diy_rank_icon{display:inline-flex;height:auto;margin-right:",[0,2],";padding-left:",[0,14],";width:",[0,68.9],"}\n.",[1],"product-diy-rank-box{align-items:center;display:flex}\n.",[1],"product-diy-rank-box .",[1],"custom_zoneName{align-items:center;box-sizing:border-box;display:flex;padding-left:",[0,14],"}\n.",[1],"custom_rankTag_box{align-items:center;display:flex;position:relative}\n.",[1],"rankTag_verticalLine_line{background:#ddd;display:inline-block;height:",[0,24],";width:",[0,2],"}\n.",[1],"product-diy-rank_text{font-size:11px!important;padding-bottom:",[0,1],"}\n.",[1],"product-diy-businessType-box{align-items:center;display:flex}\n.",[1],"product-diy-businessType-box .",[1],"product-diy-businessType-icon{display:inline;height:auto;margin-right:",[0,2],";width:",[0,30],"}\n.",[1],"custom_isNewOpening{background-image:linear-gradient(90deg,#00dd9c,#00bad5)!important;border-radius:",[0,4],"!important;color:#fff!important;font-size:",[0,22],"!important;height:",[0,32],";line-height:",[0,32],";padding:",[0,2]," ",[0,10],"!important;text-align:center!important}\n.",[1],"product-diy-thumbsup{height:",[0,24],"!important;vertical-align:initial;width:",[0,24],"!important}\n.",[1],"diyField_showCommentsCount{align-items:center;display:block!important;height:100%}\n.",[1],"custom_nights{align-items:center;display:inline-flex;margin-bottom:2.5px!important;margin-top:0!important}\n.",[1],"diyField_imageUrl{display:flex}\n.",[1],"custom_btnText{align-items:center;display:inline-flex;font-weight:700!important;justify-content:center}\n.",[1],"price_unit_icon{align-items:flex-end;display:inline-flex;font-size:",[0,24],";margin-bottom:",[0,0],"}\n.",[1],"diyField_tuanTag{align-items:center;display:inline-flex;justify-content:center;margin-bottom:",[0,.5],"}\n.",[1],"diyField_name{display:-webkit-box;font-size:",[0,28],"!important}\n.",[1],"diyField_name,.",[1],"diyField_name_overflow{-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;word-wrap:break-word;overflow:hidden;text-overflow:-o-ellipsis-lastline;text-overflow:ellipsis;word-break:break-all}\n.",[1],"diyField_name_overflow{font-size:14px!important}\n.",[1],"product_sale_off_price{color:#f00506!important;display:flex!important;font-size:",[0,26],"!important;justify-content:center!important;transform:translateY(",[0,-4],")}\n.",[1],"product_sale_off_price_wait{padding-left:",[0,110],"!important;transform:translateY(",[0,-4],")}\n.",[1],"product_sale_off_price_detail{padding-left:",[0,0],"!important;transform:translateY(",[0,-4],")}\n.",[1],"product_sale_off_priceText_detail{display:inline-flex;padding-left:",[0,0],"!important;transform:translateY(-4.5px)}\n.",[1],"diyField_index{background-color:rgba(51,51,51,0);background-size:100% 100%;border-radius:",[0,8]," ",[0,0]," ",[0,8]," ",[0,0],";bottom:0;color:#fff;font-size:",[0,22],";height:auto;left:0;line-height:",[0,18],";margin-bottom:auto;margin-right:auto;margin-top:",[0,0],";max-height:auto;max-width:auto;padding:",[0,0]," ",[0,10],";position:relative;right:0;text-align:center;top:",[0,-4],";white-space:nowrap;width:auto;z-index:3}\n.",[1],"product_showCommentsCount_box{align-items:center;display:inline-flex;justify-content:center}\n.",[1],"diyField_saleStatus{align-items:center;background-color:rgba(0,0,0,.3);display:flex;height:100%;justify-content:center;width:100%}\n.",[1],"diyField_saleStatus_4{background-color:rgba(0,0,0,.5)!important;top:",[0,-36],"!important;z-index:999!important}\n.",[1],"btn_opactity{opacity:.4!important}\n.",[1],"price_unit_showqi{align-items:flex-end;display:inline-flex;font-size:",[0,22],";font-weight:400!important;margin-bottom:",[0,0],"}\n.",[1],"loading_product{align-items:center;background-color:#fff;display:flex;height:",[0,240],";justify-content:space-between;margin:",[0,20]," auto;width:",[0,700],"}\n.",[1],"loading_product .",[1],"loading_left{background-color:#eee;background-image:url(\x22https://images3.c-ctrip.com/marketing/2022/11/sk/defalt_product.png\x22);background-position:50%;background-repeat:no-repeat;background-size:100%;height:",[0,240],";width:",[0,240],"}\n.",[1],"loading_product .",[1],"loading_right{background-color:#fff;height:",[0,240],";position:relative;width:",[0,450],"}\n.",[1],"loading_product .",[1],"loading_right .",[1],"loading_right_price{background-color:#eee;bottom:0;height:",[0,60],";left:0;position:absolute;width:",[0,220],"}\n.",[1],"loading_product .",[1],"loading_right .",[1],"loading_right_title{background-color:#eee;height:",[0,60],";left:0;position:absolute;top:0;width:100%}\n.",[1],"loading_product .",[1],"loading_right .",[1],"loading_right_tag{background-color:#eee;height:",[0,20],";left:0;position:absolute;top:",[0,70],";width:70%}\n.",[1],"loading_product .",[1],"loading_right .",[1],"loading_right_button{background-color:#eee;border-radius:",[0,60],";bottom:0;height:",[0,60],";position:absolute;right:0;width:",[0,132],"}\n.",[1],"diyField_explainStatus_icon_three{height:",[0,22],"}\n.",[1],"sk_bottomloading{background-color:hsla(0,0%,100%,.5);height:",[0,80],";position:relative;transition:.2s ease-in;width:100%;z-index:99999}\n.",[1],"spinner2{font-size:",[0,10],";height:",[0,40],";left:50%;position:absolute;text-align:center;top:50%;transform:translate(-50%,-50%);width:100%}\n.",[1],"spinner2\x3ewx-span{-webkit-animation:sk-stretchdelay 1.2s ease-in-out infinite;animation:sk-stretchdelay 1.2s ease-in-out infinite;background-color:#333;background-color:#397dff;display:inline-block;height:100%;margin:0 ",[0,6],";width:",[0,12],"}\n.",[1],"spinner2 .",[1],"rect2{-webkit-animation-delay:-1.1s;animation-delay:-1.1s}\n.",[1],"spinner2 .",[1],"rect3{-webkit-animation-delay:-1s;animation-delay:-1s}\n.",[1],"spinner2 .",[1],"rect4{-webkit-animation-delay:-.9s;animation-delay:-.9s}\n.",[1],"spinner2 .",[1],"rect5{-webkit-animation-delay:-.8s;animation-delay:-.8s}\n@-webkit-keyframes sk-stretchdelay{0%,100%,40%{-webkit-transform:scaleY(.4)}\n20%{-webkit-transform:scaleY(1)}\n}@keyframes sk-stretchdelay{0%,100%,40%{transform:scaleY(.4);-webkit-transform:scaleY(.4)}\n20%{transform:scaleY(1);-webkit-transform:scaleY(1)}\n}.",[1],"list_product_empty{height:",[0,50],";width:",[0,690],"}\n.",[1],"diyField_reduction_box{align-items:center;display:inline-flex;justify-content:center;position:relative}\n.",[1],"icon_mepty{display:inline-block;height:",[0,1],";width:",[0,12],"}\n.",[1],"custom_normal-card{background-color:#fff;margin:",[0,15]," auto}\n.",[1],"custom_customizer-card,.",[1],"custom_push-card{background-color:#fff;margin:",[0,0]," auto}\n.",[1],"custom_customizer-card{height:auto;width:",[0,292],"}\n.",[1],"custom_simple_class_1{height:",[0,164],"!important;width:",[0,492],"!important}\n.",[1],"custom_simple_class_2{height:",[0,223],"!important;width:",[0,492],"!important}\n.",[1],"custom_simple_class_1 .",[1],"component_row,.",[1],"custom_simple_class_2 \x3e .",[1],"component_row{height:100%;width:100%}\n.",[1],"shelves_empty_wrap{align-items:center;background:#eee;border-radius:",[0,12],";display:flex;flex-direction:column;justify-content:center;margin:",[0,16]," auto ",[0,22],";min-height:",[0,120],";width:",[0,702],"}\n.",[1],"shelves_empty_wrap .",[1],"desc{color:#555;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;letter-spacing:",[0,0],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mktshelves/legaocards/index.wxss:1:7755)",{path:"./pages/mktshelves/legaocards/index.wxss"});__wxAppCode__['pages/mktshelves/legaocards/normal/normal.wxss'] = setCssToHead([".",[1],"custom_scene_class{height:auto!important}\n.",[1],"scene_box_hidden{display:none;opacity:0;transform:scale(0)}\n.",[1],"custom_scene_class{max-height:",[0,240],";max-height:",[0,172],"}\n.",[1],"mkt_sk_card_layout{display:inline-flex;margin:0!important;padding:0!important;position:relative}\n.",[1],"mkt_sk_card_left{background:url(\x22https://images3.c-ctrip.com/marketing/2023/03/sk/default.png\x22) 50% no-repeat;background-size:50%}\n.",[1],"mkt_sk_card_left,.",[1],"mkt_sk_card_productimage_wrap{border-radius:",[0,8],";overflow:hidden;position:relative;width:",[0,240],"}\n.",[1],"mkt_sk_card_productimage_wrap{height:100%;max-height:",[0,240],"}\n.",[1],"mkt_sk_card_productimage{margin:auto;max-height:100%;object-fit:contain;right:0;width:100%}\n.",[1],"mkt_sk_card_position,.",[1],"mkt_sk_card_productimage{display:inline-flex;left:0;position:absolute;top:0}\n.",[1],"mkt_sk_card_position_text{background:rgba(51,51,51,.8);border-radius:",[0,14]," 0 ",[0,14]," 0!important;color:#fff;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif!important;font-size:",[0,24],"!important;line-height:",[0,40],";min-width:auto!important;padding:0 ",[0,12],"!important;text-align:center;width:auto!important}\n.",[1],"mkt_sk_recommendicon{border-radius:",[0,0],"!important;display:inline-flex;height:",[0,60],";position:absolute;right:",[0,20],";top:0;width:",[0,50],"}\n.",[1],"mkt_sk_explanationbox{align-items:center;background:linear-gradient(-90deg,#ff001b,#f60);bottom:0;color:#fff;display:inline-flex;font-size:",[0,26],";justify-content:center;left:0;position:absolute;text-align:center}\n.",[1],"mkt_sk_explanation{height:",[0,32],";line-height:",[0,32],";width:100%}\n.",[1],"mkt_sk_explanationicon{background-size:",[0,24],";display:inline-flex;height:",[0,24],";margin-right:",[0,4],";width:",[0,24],"}\n.",[1],"mkt_sk_explanation_ing{font-size:",[0,20],"}\n.",[1],"mkt_sk_explanation_item{align-items:center;color:#fff;display:inline-flex;font-size:",[0,26],";justify-content:center;text-align:center}\n.",[1],"mkt_sk_explanation_askbox{background:rgba(0,0,0,.6);border-radius:",[0,44],";bottom:",[0,16],";height:",[0,48],";left:50%;line-height:",[0,60],";position:absolute;transform:translateX(-50%);width:",[0,128],"}\n.",[1],"mkt_sk_explanation_askbox_addMessage{background:#ddd!important;overflow:hidden;width:",[0,208],"!important}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_text{font-size:",[0,24],"}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_icon{background-image:url(\x22https://images3.c-ctrip.com/marketing/2023/03/sk/white-voicenew.png\x22)!important;background-size:",[0,24],";height:",[0,24],";margin-right:",[0,4],";margin-top:",[0,2],";width:",[0,24],"}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_textStatus{background:hsla(0,0%,100%,.9)!important}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_message,.",[1],"mkt_sk_explanation_askbox .",[1],"ask_textStatus{border:",[0,1]," solid transparent;border-radius:",[0,44],";color:#333!important;display:inline-flex;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif;font-size:12px;font-weight:500;height:100%;justify-content:center;line-height:",[0,47],";width:100%}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_message{background:transparent!important}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_textStatus{border-color:#ddd;color:rgba(51,51,51,.5)!important}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_message{border-color:transparent}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_icon,.",[1],"mkt_sk_explanation_close .",[1],"ask_text{opacity:.45!important}\n.",[1],"mkt_sk_explanation_saleoff_box{align-items:center;background:rgba(0,0,0,.5)!important;border-radius:",[0,8]," ",[0,8]," ",[0,8]," ",[0,8],";bottom:0;display:flex;justify-content:center;left:0;position:absolute;right:0;top:0}\n.",[1],"mkt_sk_explanation_saleoff_box .",[1],"saleoff_text{color:#fff;font-size:",[0,26],"}\n.",[1],"mkt_sk_card_right{display:flex;flex:1;flex-direction:column;justify-content:space-between;min-height:",[0,180],";padding:0 0 0 ",[0,16],";width:",[0,450],"}\n.",[1],"mkt_sk_card_producttitle{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#222;display:-webkit-box;font-size:14px;font-weight:700;letter-spacing:-.17px;line-height:",[0,34],";max-height:",[0,68],";overflow:hidden;text-align:left;white-space:pre-wrap}\n.",[1],"mkt_sk_card_producttitle .",[1],"mkt_sk_card_bigMktImg{display:inline-flex;height:14px;margin-right:3px;max-width:40px;transform:translateY(1.8px)}\n.",[1],"mkt_sk_card_score_layout{align-items:center;display:flex;height:",[0,26],";line-height:",[0,26],";margin-top:",[0,12],"}\n.",[1],"mkt_sk_card_rangtag{height:",[0,32],"}\n.",[1],"mkt_sk_card_score,.",[1],"mkt_sk_card_score_unit{color:#111;font-size:",[0,26],"}\n.",[1],"mkt_sk_card_commentsCount_icon{background:#ddd;height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_commentsCount_count{color:#666;font-size:",[0,22],";font-weight:300}\n.",[1],"mkt_sk_card_rangtag_box{align-items:center;display:inline-flex}\n.",[1],"mkt_sk_card_rangtag_beforeicon{background:#ddd;height:",[0,26],";margin-left:",[0,10],";margin-right:",[0,10],";opacity:0;width:",[0,0],"}\n.",[1],"mkt_sk_card_rangtag_infobox{align-items:center;background:#ffeedf;border-radius:",[0,4],";display:flex;height:",[0,32],";padding-left:",[0,0],"!important;padding-right:",[0,8],"}\n.",[1],"mkt_sk_card_priceText_wrap{align-items:center;display:flex;flex:1;height:100%;position:relative;width:0}\n.",[1],"mkt_sk_card_priceText_wrap .",[1],"mkt_sk_card_priceText_empty{color:#f80056!important}\n.",[1],"mkt_sk_card_rangtag_icon{display:inline-flex;height:100%;width:",[0,24],"}\n.",[1],"mkt_sk_card_rangtag_text{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#673114;display:-webkit-box;font-size:",[0,20],";height:",[0,32],";line-height:",[0,32],";margin-right:",[0,4],";overflow:hidden;padding-left:",[0,4],";white-space:pre-wrap}\n.",[1],"mkt_sk_card_zoneName_box{align-items:center;display:inline-flex;margin-left:",[0,12],"}\n.",[1],"mkt_sk_card_zoneName_beforeicon{height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_zoneName_infobox{align-items:center;border-radius:",[0,4],";display:inline-flex;height:",[0,32],";padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"mkt_sk_card_zoneName_icon{display:inline-flex;height:",[0,24],";width:",[0,24],"}\n.",[1],"mkt_sk_card_zoneName_text{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#666;display:-webkit-box;font-size:",[0,22],";margin-right:",[0,4],";overflow:hidden;padding-left:",[0,4],"}\n.",[1],"mkt_sk_card_tuanTag{align-items:center;background-size:100% 100%;display:inline-flex;flex-wrap:wrap;height:",[0,32],";overflow:hidden}\n.",[1],"mkt_sk_card_tuanTagitem{align-items:center;background-image:linear-gradient(270deg,rgba(231,109,5,.2),rgba(255,163,58,.2));border-radius:",[0,4],";color:#f70;flex-direction:row;font-size:",[0,22],";height:",[0,32],";justify-content:center;line-height:",[0,34],";margin-right:",[0,8],";padding:0 ",[0,6],"}\n.",[1],"mkt_sk_card_taglist{display:flex;flex-wrap:wrap;height:",[0,32],";margin-top:",[0,12],";overflow:hidden}\n.",[1],"mkt_sk_card_tagitem{align-items:center;background:#f2f5f8;border-radius:2px 2px 2px 2px;color:#5678a8;flex-direction:row;font-size:11px;height:",[0,32],";justify-content:center;line-height:",[0,34],";margin-right:",[0,8],";padding:0 4px}\n.",[1],"mkt_sk_card_productactivitytag{align-items:center;background-color:initial;background-image:linear-gradient(270deg,rgba(255,56,161,.9),rgba(255,129,85,.9));background-size:100% 100%;border-radius:",[0,4],";color:#fff;display:inline-flex;font-size:",[0,20],";font-weight:700;justify-content:center;margin-right:",[0,2],";padding:",[0,1]," ",[0,8],";text-align:center}\n.",[1],"mkt_sk_card_price_layout{align-items:flex-end;display:flex;flex:1}\n.",[1],"mkt_sk_card_price_wrap{flex:1;width:0}\n.",[1],"mkt_sk_card_price_box{align-items:flex-end;display:flex;flex-direction:row}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_unit{letter-spacing:",[0,-.35],";min-width:",[0,18],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_unit,.",[1],"mkt_sk_card_price_start{color:#f02;display:inline-block;font-size:",[0,22],";font-weight:500;height:",[0,26],";line-height:",[0,26],";text-align:center}\n.",[1],"mkt_sk_card_price_start{letter-spacing:",[0,.35],";min-width:",[0,22],";padding-left:",[0,2],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_priceText{color:#f02;font-size:",[0,40],";font-weight:600;height:",[0,48],";letter-spacing:",[0,-.54],";line-height:",[0,48],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_priceSuffix{color:#f02;display:inline-block;font-size:",[0,22],";font-weight:500;height:",[0,26],";letter-spacing:",[0,-.85],";line-height:",[0,26],";margin-left:",[0,4],";text-align:center}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_originPrice{color:#999!important;font-size:",[0,22],";font-weight:400;height:",[0,24],";letter-spacing:",[0,0],";line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"mkt_sk_card_priceText_empty{color:#999!important;font-size:",[0,28],"!important}\n.",[1],"mkt_sk_card_reducedPrice{align-items:center;border-radius:",[0,4],";display:flex;font-size:",[0,18],";height:",[0,24],";justify-content:center;overflow:hidden;width:max-content}\n.",[1],"mkt_sk_card_reduced_text{align-items:center;background:linear-gradient(-90deg,#ff001b,#f60);color:#fff;display:flex;font-size:9px;line-height:",[0,24],";padding:",[0,0]," ",[0,10]," 0 ",[0,8],"}\n.",[1],"mkt_sk_card_discount_text{align-items:center;background:#ffe6e8;border:",[0,.2]," solid #ff001b;border-radius:0 ",[0,4]," ",[0,4]," 0;box-sizing:border-box;color:#f02;display:flex;font-size:",[0,18],";height:",[0,24],";padding:0 ",[0,12],"}\n.",[1],"mkt_sk_card_btn_box{align-items:center;background:#ff001b;border-radius:",[0,30],";color:#fff;display:inline-flex;font-size:12px;height:",[0,60],";justify-content:center;line-height:",[0,60],";margin-left:",[0,10],";position:relative;text-align:center;width:",[0,132],"}\n.",[1],"mkt_sk_card_btn_unit{background-image:none!important;font-size:",[0,27],"!important;font-weight:700}\n.",[1],"mkt_sk_card_btn_disabled{background-color:hsla(0,0%,100%,.5);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"mkt_sk_card_cart_box{display:flex;flex-direction:row}\n.",[1],"mkt_sk_card_cart_unit{align-items:center;background:#ffe9e2;border-radius:",[0,30]," 0 0 ",[0,30],";box-sizing:border-box;display:flex;height:",[0,60],";padding-left:",[0,18],";width:",[0,68],";z-index:1}\n.",[1],"mkt_sk_card_cart_image{height:",[0,38],";width:",[0,38],"}\n.",[1],"mkt_sk_card_cart_btn_unit{align-items:center;border-radius:0 ",[0,30]," ",[0,30]," 0;box-sizing:border-box;display:flex;font-size:",[0,24],"!important;justify-content:center;width:",[0,92],"}\n",],undefined,{path:"./pages/mktshelves/legaocards/normal/normal.wxss"});__wxAppCode__['pages/mktshelves/legaocards/push/push.wxss'] = setCssToHead([".",[1],"mkt_sk_card_layout{display:inline-flex;flex-direction:column;margin:0!important;padding:0!important;position:relative;width:100%}\n.",[1],"mkt_sk_card_left{background:url(\x22https://images3.c-ctrip.com/marketing/2023/03/sk/default.png\x22) 50% no-repeat;background-size:50%;border-radius:8px 8px 0 0;max-height:",[0,219],";overflow:hidden;position:relative;width:100%}\n.",[1],"mkt_sk_card_productimage{height:",[0,219],";width:100%}\n.",[1],"mkt_sk_card_position{display:inline-flex;left:0;position:absolute;top:",[0,0],"}\n.",[1],"mkt_sk_card_position_text{font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif!important;font-size:",[0,24],";min-width:auto!important;padding:0 ",[0,12],"!important;width:auto!important}\n.",[1],"mkt_sk_card_position_live,.",[1],"mkt_sk_card_position_text{background:#333;border-radius:",[0,14]," 0 ",[0,14]," 0!important;color:#fff;line-height:",[0,40],";text-align:center}\n.",[1],"mkt_sk_card_position_live{font-size:",[0,22],";justify-content:center;letter-spacing:0;min-width:",[0,122],";padding:",[0,3]," ",[0,6],"}\n.",[1],"mkt_sk_card_position_live,.",[1],"mkt_sk_card_position_live wx-view{align-items:center;display:inline-flex}\n.",[1],"mkt_sk_card_position_playing{display:inline-flex;height:12px;margin:0 ",[0,5],";transform:translateY(",[0,-3],");width:12px}\n.",[1],"mkt_sk_recommendicon{border-radius:",[0,0],"!important;display:inline-flex;height:",[0,60],";position:absolute;right:",[0,40],";top:0;width:",[0,50],"}\n.",[1],"mkt_sk_explanationbox{align-items:center;background:linear-gradient(-90deg,#ff001b,#f60);bottom:0;color:#fff;display:inline-flex;font-size:",[0,26],";justify-content:center;left:0;position:absolute;text-align:center}\n.",[1],"mkt_sk_explanation{height:",[0,32],";line-height:",[0,32],";width:100%}\n.",[1],"mkt_sk_explanationicon{background-size:",[0,24],";display:inline-flex;height:",[0,24],";margin-right:",[0,4],";width:",[0,24],"}\n.",[1],"mkt_sk_explanation_ing{font-size:",[0,20],"}\n.",[1],"mkt_sk_explanation_item{align-items:center;color:#fff;display:inline-flex;font-size:",[0,26],";justify-content:center;text-align:center}\n.",[1],"mkt_sk_explanation_askbox{background:rgba(0,0,0,.6);border-radius:",[0,44],";bottom:",[0,16],";height:",[0,48],";left:50%;line-height:",[0,60],";position:absolute;transform:translateX(-50%);width:",[0,128],"}\n.",[1],"mkt_sk_explanation_askbox_addMessage{background:#ddd!important;overflow:hidden;width:",[0,208],"!important}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_text{font-size:",[0,24],"}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_icon{background-image:url(\x22https://images3.c-ctrip.com/marketing/2023/03/sk/white-voicenew.png\x22)!important;background-size:",[0,24],";height:",[0,24],";margin-right:",[0,4],";margin-top:",[0,2],";width:",[0,24],"}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_textStatus{background:hsla(0,0%,100%,.9)!important}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_message,.",[1],"mkt_sk_explanation_askbox .",[1],"ask_textStatus{border:",[0,1]," solid transparent;border-radius:",[0,44],";color:#333!important;display:inline-flex;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif;font-size:",[0,24],";font-weight:500;height:100%;justify-content:center;line-height:",[0,47],";width:100%}\n.",[1],"mkt_sk_explanation_askbox .",[1],"ask_message{background:transparent!important}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_textStatus{border-color:#ddd;color:rgba(51,51,51,.5)!important}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_message{border-color:transparent}\n.",[1],"mkt_sk_explanation_close .",[1],"ask_icon,.",[1],"mkt_sk_explanation_close .",[1],"ask_text{opacity:.45!important}\n.",[1],"mkt_sk_explanation_saleoff_box{align-items:center;background:rgba(0,0,0,.5)!important;border-radius:",[0,8]," ",[0,8]," ",[0,8]," ",[0,8],";bottom:0;display:flex;justify-content:center;left:0;position:absolute;right:0;top:0}\n.",[1],"mkt_sk_explanation_saleoff_box .",[1],"saleoff_text{color:#fff;font-size:",[0,26],"}\n.",[1],"mkt_sk_card_right{display:flex;flex:1;flex-direction:column;justify-content:space-between;padding:",[0,4]," ",[0,8]," ",[0,8],"}\n.",[1],"mkt_sk_card_producttitle{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#333;display:-webkit-box;font-size:",[0,28],";font-weight:700;letter-spacing:-.17px;line-height:",[0,34],";margin-bottom:",[0,8],";max-height:",[0,68],";overflow:hidden;text-align:left}\n.",[1],"mkt_sk_card_producttitle .",[1],"mkt_sk_card_bigMktImg{display:inline-flex;height:15px;margin-right:2px;transform:translateY(2px)}\n.",[1],"mkt_sk_card_score_layout{align-items:center;display:flex;height:",[0,26],";line-height:",[0,26],";margin-bottom:",[0,8],"}\n.",[1],"mkt_sk_card_rangtag{height:",[0,32],"}\n.",[1],"mkt_sk_card_score,.",[1],"mkt_sk_card_score_unit{color:#0086f6;font-size:",[0,26],";font-weight:600}\n.",[1],"mkt_sk_card_commentsCount_icon{background:#ddd;height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_commentsCount_count{color:#666;font-size:",[0,22],";font-weight:300}\n.",[1],"mkt_sk_card_rangtag_box{align-items:center;display:inline-flex}\n.",[1],"mkt_sk_card_rangtag_beforeicon{background:#ddd;height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_rangtag_infobox{align-items:center;background:#ffeedf;border-radius:",[0,4],";display:flex;height:",[0,32],";padding-left:",[0,0],";padding-right:",[0,0],"}\n.",[1],"mkt_sk_card_rangtag_icon{display:inline-flex;height:",[0,32],";min-width:",[0,80],";width:",[0,32],"}\n.",[1],"mkt_sk_card_rangtag_text{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#673114;display:-webkit-box;font-size:",[0,20],";font-weight:500;font-weight:700;height:",[0,32],";line-height:",[0,32],";margin-right:",[0,4],";overflow:hidden;padding-left:",[0,2],";padding-right:",[0,6],";white-space:pre-wrap}\n.",[1],"mkt_sk_card_zoneName_box{align-items:center;display:inline-flex;margin-left:",[0,12],"}\n.",[1],"mkt_sk_card_zoneName_beforeicon{height:",[0,26],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,1],"}\n.",[1],"mkt_sk_card_zoneName_infobox{align-items:center;border-radius:",[0,4],";display:inline-flex;height:",[0,32],";padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"mkt_sk_card_zoneName_icon{display:inline-flex;height:",[0,24],";width:",[0,24],"}\n.",[1],"mkt_sk_card_zoneName_text{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#666;display:-webkit-box;font-size:",[0,22],";margin-right:",[0,4],";overflow:hidden;padding-left:",[0,4],"}\n.",[1],"mkt_sk_card_tuanTag{align-items:center;background-size:100% 100%;display:inline-flex;flex-wrap:wrap;height:",[0,32],";overflow:hidden}\n.",[1],"mkt_sk_card_tuanTagitem{align-items:center;background-image:linear-gradient(270deg,rgba(231,109,5,.2),rgba(255,163,58,.2));border-radius:",[0,4],";color:#f70;flex-direction:row;font-size:",[0,22],";height:",[0,32],";justify-content:center;line-height:",[0,34],";margin-right:",[0,8],";padding:0 ",[0,6],"}\n.",[1],"mkt_sk_card_taglist{display:flex;flex-wrap:wrap;height:",[0,32],";margin-bottom:",[0,8],";overflow:hidden}\n.",[1],"mkt_sk_card_tagitem{align-items:center;background:#f2f5f8;border-radius:2px;color:#5678a8;flex-direction:row;font-size:11px;height:",[0,32],";justify-content:center;line-height:",[0,34],";margin-right:",[0,7],";padding:0 4px}\n.",[1],"mkt_sk_card_productactivitytag{align-items:center;background-color:initial;background-image:linear-gradient(270deg,rgba(255,56,161,.9),rgba(255,129,85,.9));background-size:100% 100%;border-radius:",[0,4],";color:#fff;display:inline-flex;font-size:",[0,20],";font-weight:700;justify-content:center;margin-right:",[0,2],";padding:",[0,1]," ",[0,8],";text-align:center}\n.",[1],"mkt_sk_card_price_layout{align-items:flex-end;background:#fff0f5;border-radius:",[0,8],";display:flex;flex:1;height:",[0,50],";width:",[0,276],"}\n.",[1],"mkt_sk_card_price_wrap{flex:1;height:",[0,50],"!important;width:0}\n.",[1],"mkt_sk_card_priceText_wrap{align-items:center;display:flex;flex:1;height:100%;position:relative;width:0}\n.",[1],"mkt_sk_card_priceText_wrap .",[1],"mkt_sk_card_priceText_empty{color:#f80056!important;font-size:",[0,22],";font-weight:400;height:",[0,26],";line-height:",[0,26],";padding-left:",[0,8],"}\n.",[1],"mkt_sk_card_price_box{align-items:flex-end;display:flex;flex-direction:row}\n.",[1],"mkt_sk_card_price{align-items:center;display:flex;position:relative}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_unit{letter-spacing:",[0,-.35],";min-width:",[0,18],";padding-left:",[0,8],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_unit,.",[1],"mkt_sk_card_price_start{color:#f80056;display:inline-block;font-size:",[0,22],";font-weight:500;height:",[0,26],";line-height:",[0,26],";text-align:center}\n.",[1],"mkt_sk_card_price_start{letter-spacing:",[0,.35],";min-width:",[0,22],";transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_priceText{color:#f80056;font-size:",[0,40],";font-weight:600;height:",[0,48],";letter-spacing:",[0,-.54],";line-height:",[0,48],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_small{font-size:",[0,36],"}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_priceSuffix{color:#f02;display:inline-block;font-size:",[0,22],";font-weight:500;height:",[0,26],";letter-spacing:",[0,-.85],";line-height:",[0,26],";text-align:center;transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"mkt_sk_card_price .",[1],"mkt_sk_card_price_originPrice{color:#999!important;font-size:",[0,22],";font-weight:400;height:",[0,24],";letter-spacing:",[0,0],";line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"mkt_sk_card_priceText_empty{color:#999!important;font-size:",[0,28],"!important}\n.",[1],"mkt_sk_card_custom_priceText{align-items:center;display:flex;height:100%!important;transform:translateY(",[0,1],");width:100%}\n.",[1],"mkt_sk_card_reducedPrice{align-items:center;border-radius:",[0,4],";display:flex;font-size:",[0,18],";height:",[0,24],";justify-content:center;overflow:hidden;width:max-content}\n.",[1],"mkt_sk_card_reduced_text{align-items:center;color:#f80056;display:flex;font-size:9px;line-height:",[0,24],";padding:",[0,0]," ",[0,10]," 0 ",[0,0],"}\n.",[1],"mkt_sk_card_discount_text{align-items:center;box-sizing:border-box;color:#f80056;display:flex;font-size:",[0,20],";height:",[0,24],";padding:0 ",[0,2]," 0 ",[0,0],"}\n.",[1],"mkt_sk_card_discount_icon{border-radius:50%;display:inline-flex;height:",[0,23],";margin-right:",[0,4],";width:",[0,23],"}\n.",[1],"mkt_sk_card_btn_box{align-items:center;background-image:url(\x22https://images3.c-ctrip.com/marketing/2023/12/live/icon_prize_box.png\x22);background-position:50%;background-repeat:no-repeat;background-size:100% 100%;color:#fff;display:inline-flex;height:",[0,50],";justify-content:center;line-height:",[0,50],";margin-left:",[0,0],";position:relative;right:",[0,8],";text-align:center;width:",[0,84],"}\n.",[1],"mkt_sk_card_btn_unit{font-size:13px;font-weight:700}\n.",[1],"mkt_sk_card_btn_title{color:#fff;display:inline-block;font-size:",[0,26],";letter-spacing:0;transform:translateX(",[0,10],") translateY(",[0,-2],")}\n.",[1],"mkt_sk_card_btn_disabled{background-color:hsla(0,0%,100%,.5);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"mkt_sk_card_price_layout .",[1],"mkt_sk_card_price_layout_empty{background:linear-gradient(90deg,#ff6a00,#f40b7c);border-radius:",[0,8],";color:#fff;display:flex;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif;font-size:",[0,26],";font-weight:400;height:",[0,50],";justify-content:center;letter-spacing:0;line-height:",[0,48],";width:",[0,276],"}\n.",[1],"mkt_sk_card_reducedPrice_layout{margin-bottom:",[0,8],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mktshelves/legaocards/push/push.wxss:1:999)",{path:"./pages/mktshelves/legaocards/push/push.wxss"});__wxAppCode__['pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxss'] = setCssToHead([".",[1],"wrap{background:#fff;border-radius:",[0,8]," ",[0,8]," ",[0,8]," ",[0,8],";box-sizing:border-box;height:",[0,214],";padding:",[0,8],";width:",[0,529],"}\n.",[1],"tag-wrap,.",[1],"wrap{display:flex;overflow:hidden}\n.",[1],"tag-wrap{flex-direction:row;flex-wrap:wrap;margin:",[0,8]," 0 0;max-height:",[0,72],"}\n.",[1],"tag-wrap wx-text{border:",[0,1]," solid #5678a833;border-radius:",[0,4],";color:#5678a8;font-size:",[0,22],";font-weight:400;line-height:",[0,24],";margin-bottom:",[0,4],";margin-right:",[0,4],";overflow:hidden;padding:",[0,2]," ",[0,4],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"normal-btn{background:linear-gradient(90deg,#ff6a00,#f40b7c);border-radius:",[0,8],";color:#fff;font-size:",[0,26],";font-weight:400;height:",[0,42],";letter-spacing:",[0,0],";line-height:",[0,42],";text-align:center;width:",[0,140],"}\n.",[1],"w-left{border-radius:",[0,6]," ",[0,6]," ",[0,6]," ",[0,6],";flex-shrink:0;overflow:hidden;position:relative;width:",[0,114],"}\n.",[1],"w-right{display:flex;flex:1;flex-direction:column;overflow:hidden;padding:",[0,8]," ",[0,16],"}\n.",[1],"abs{display:inline-flex;position:absolute}\n.",[1],"live{background:#333;bottom:0;color:#fff;font-size:",[0,20],";height:",[0,28],";justify-content:center;left:0;letter-spacing:0;line-height:",[0,40],";text-align:center;width:100%}\n.",[1],"live,.",[1],"live wx-view{align-items:center;display:inline-flex}\n.",[1],"playing{display:inline-flex;height:",[0,20],";margin-right:",[0,5],";width:",[0,20],"}\n.",[1],"productimage_wrap{border-radius:",[0,8],";height:100%;max-height:",[0,240],";overflow:hidden;position:relative;width:100%}\n.",[1],"productimage{display:inline-flex;left:0;margin:auto;max-height:100%;object-fit:contain;position:absolute;right:0;top:0;width:100%}\n.",[1],"leftCorner{background:#333;border-radius:",[0,6]," 0 ",[0,6]," 0;box-sizing:border-box;color:#fff;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif;font-size:",[0,22],";justify-content:center;left:0;line-height:",[0,24],";min-width:",[0,36],";padding:",[0,4]," ",[0,6],";text-align:center;top:0}\n.",[1],"producttitle{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#222;display:-webkit-box;flex-shrink:0;font-size:",[0,28],";font-weight:500;letter-spacing:-.17px;line-height:",[0,34],";max-height:",[0,72],";overflow:hidden;text-align:left;white-space:normal}\n.",[1],"foot{align-items:flex-end;display:flex;flex:1;justify-content:space-between}\n.",[1],"f-left{flex-direction:column}\n.",[1],"f-right{flex-shrink:0;position:relative}\n.",[1],"card_price{align-items:center;display:flex;position:relative}\n.",[1],"card_price .",[1],"card_price_unit{font-size:",[0,22],";font-weight:500;height:",[0,26],";letter-spacing:",[0,-.35],";line-height:",[0,26],";min-width:",[0,18],"}\n.",[1],"card_price .",[1],"card_price_unit,.",[1],"card_price_start{color:#f80056;display:inline-block;text-align:center}\n.",[1],"card_price_start{font-size:",[0,18],";height:",[0,22],";line-height:",[0,22],";min-width:",[0,22],";transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"card_price_start.",[1],"market-price{color:#8a4e35;font-size:",[0,18],";font-weight:400;line-height:",[0,20],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_small{font-size:",[0,36],"}\n.",[1],"card_price .",[1],"card_price_originPrice{color:#999!important;font-size:",[0,22],";font-weight:400;height:",[0,24],";letter-spacing:",[0,0],";line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_priceText{color:#f80056;font-size:",[0,36],";font-weight:600;height:",[0,38],";letter-spacing:",[0,-.58],";line-height:",[0,38],";margin:0 ",[0,3],"}\n.",[1],"card_btn_title{color:#fff;display:inline-block;font-size:",[0,24],";font-weight:700;letter-spacing:0;line-height:1;margin-left:",[0,15],"}\n.",[1],"card_btn_disabled{z-index:1}\n.",[1],"card_btn_unit{background-image:none!important;font-size:",[0,27],"!important;font-weight:700}\n.",[1],"card_btn_disabled{background-color:hsla(0,0%,100%,.5);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"b-left{display:flex}\n.",[1],"b-left,.",[1],"b-right{align-items:center;justify-content:center}\n.",[1],"b-right{background-image:url(https://images3.c-ctrip.com/marketing/2023/12/live/icon_prize_box.png);background-position:50%;background-repeat:no-repeat;background-size:100% 100%;box-sizing:border-box;color:#fff;display:inline-flex;height:",[0,50],";line-height:",[0,50],";padding:0 ",[0,15],";position:relative;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxss:1:1095)",{path:"./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxss"});__wxAppCode__['pages/mktshelves/legaocards/replayNormal/replayNormal.wxss'] = setCssToHead([".",[1],"wrap{background:#fff;border-radius:",[0,8]," ",[0,8]," ",[0,8]," ",[0,8],";box-sizing:border-box;display:flex;height:",[0,214],";padding:",[0,8],";width:",[0,529],"}\n.",[1],"w-left,.",[1],"wrap{overflow:hidden}\n.",[1],"w-left{border-radius:",[0,6]," ",[0,6]," ",[0,6]," ",[0,6],";flex-shrink:0;position:relative;width:",[0,114],"}\n.",[1],"w-right{display:flex;flex:1;flex-direction:column;padding:",[0,8]," ",[0,16],"}\n.",[1],"abs{display:inline-flex;position:absolute}\n.",[1],"live{background:#333;bottom:0;color:#fff;font-size:",[0,20],";height:",[0,28],";justify-content:center;left:0;letter-spacing:0;line-height:",[0,40],";text-align:center;width:100%}\n.",[1],"live,.",[1],"live wx-view{align-items:center;display:inline-flex}\n.",[1],"playing{display:inline-flex;height:",[0,20],";margin-right:",[0,5],";width:",[0,20],"}\n.",[1],"productimage_wrap{border-radius:",[0,8],";height:100%;max-height:",[0,240],";overflow:hidden;position:relative;width:100%}\n.",[1],"productimage{display:inline-flex;left:0;margin:auto;max-height:100%;object-fit:contain;position:absolute;right:0;top:0;width:100%}\n.",[1],"leftCorner{background:#333;border-radius:",[0,6]," 0 ",[0,6]," 0;box-sizing:border-box;color:#fff;font-family:-apple-system-font,Helvetica Neue,Helvetica,sans-serif;font-size:",[0,22],";justify-content:center;left:0;line-height:",[0,24],";min-width:",[0,36],";padding:",[0,4]," ",[0,6],";text-align:center;top:0}\n.",[1],"producttitle{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#222;display:-webkit-box;font-size:",[0,28],";font-weight:500;letter-spacing:-.17px;line-height:",[0,34],";max-height:",[0,68],";overflow:hidden;text-align:left;white-space:normal}\n.",[1],"rangtag_box{align-items:center;display:inline-flex;margin:",[0,5]," 0}\n.",[1],"rangtag_beforeicon{background:#ddd;height:",[0,26],";margin-left:",[0,10],";margin-right:",[0,10],";opacity:0;width:",[0,0],"}\n.",[1],"rangtag_infobox{align-items:center;background:#ffeedf;border-radius:",[0,4],";display:flex;height:",[0,32],";padding-left:",[0,0],"!important}\n.",[1],"rangtag_icon{display:inline-flex;height:100%;width:100%}\n.",[1],"rankTag-wrap{background:linear-gradient(90deg,#f6ddc6,#f1b694);border-radius:",[0,4],";height:",[0,32],";justify-content:center;margin-right:",[0,5],";width:",[0,32],"}\n.",[1],"discount_text,.",[1],"rankTag-wrap{align-items:center;display:flex}\n.",[1],"discount_text{box-sizing:border-box;color:#f80056;font-size:",[0,18],";font-weight:500;height:",[0,24],";margin-bottom:",[0,5],";padding:0 ",[0,2]," 0 ",[0,0],"}\n.",[1],"discount_icon{border-radius:50%;display:inline-flex;height:",[0,23],";margin-right:",[0,4],";width:",[0,23],"}\n.",[1],"rangtag_text{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#673114;display:-webkit-box;font-size:",[0,20],";font-weight:500;height:",[0,32],";line-height:",[0,32],";overflow:hidden;padding-left:",[0,2],";padding-right:",[0,5],";white-space:pre-wrap}\n.",[1],"foot{align-items:flex-end;display:flex;flex:1;justify-content:space-between}\n.",[1],"f-left{flex-direction:column}\n.",[1],"f-right{flex-shrink:0}\n.",[1],"card_price_box{align-items:flex-end;display:flex;flex-direction:row}\n.",[1],"card_price{align-items:center;display:flex;position:relative;white-space:nowrap}\n.",[1],"card_price .",[1],"card_price_unit{font-size:",[0,22],";font-weight:500;height:",[0,26],";letter-spacing:",[0,-.35],";line-height:",[0,26],";min-width:",[0,18],"}\n.",[1],"card_price .",[1],"card_price_unit,.",[1],"card_price_start{color:#f80056;display:inline-block;text-align:center}\n.",[1],"card_price_start{font-size:",[0,18],";height:",[0,22],";line-height:",[0,22],";min-width:",[0,22],";transform:translateY(",[0,-2],") translateX(",[0,2],")}\n.",[1],"card_price_start.",[1],"market-price{color:#8a4e35;font-size:",[0,18],";font-weight:400;line-height:",[0,20],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_small{font-size:",[0,36],"}\n.",[1],"card_price .",[1],"card_price_originPrice{color:#999!important;font-size:",[0,22],";font-weight:400;height:",[0,24],";letter-spacing:",[0,0],";line-height:",[0,24],";margin-left:",[0,6],";text-decoration:line-through}\n.",[1],"card_price .",[1],"card_price_priceText{color:#f80056;font-size:",[0,36],";font-weight:600;height:",[0,38],";letter-spacing:",[0,-.58],";line-height:",[0,38],";margin:0 ",[0,3],"}\n.",[1],"card_btn_title{color:#fff;display:inline-block;font-size:",[0,24],";font-weight:700;letter-spacing:0;line-height:1;margin-left:",[0,15],";white-space:nowrap}\n.",[1],"card_btn_disabled{z-index:1}\n.",[1],"card_btn_unit{background-image:none!important;font-size:",[0,27],"!important;font-weight:700}\n.",[1],"card_btn_disabled{background-color:hsla(0,0%,100%,.5);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"card_cart_image{height:",[0,26],";padding:0 ",[0,10]," 0 ",[0,20],";width:",[0,31],"}\n.",[1],"btn,.",[1],"btn2{background:#fce6e6;border-radius:",[0,8],";display:flex;overflow:hidden;position:relative}\n.",[1],"btn2{justify-content:center;width:100%}\n.",[1],"card_btn_title2{color:#ff001b;font-size:",[0,24],";font-weight:700;letter-spacing:0;line-height:",[0,48],";white-space:nowrap}\n.",[1],"b-left{display:flex}\n.",[1],"b-left,.",[1],"b-right{align-items:center;justify-content:center}\n.",[1],"b-right{background-image:url(https://images3.c-ctrip.com/marketing/2023/12/live/icon_prize_box.png);background-position:50%;background-repeat:no-repeat;background-size:100% 100%;box-sizing:border-box;color:#fff;display:inline-flex;height:",[0,48],";line-height:",[0,50],";padding:0 ",[0,15],";position:relative;text-align:center}\n.",[1],"tag-wrap{display:flex;flex-direction:row;flex-wrap:wrap;height:",[0,32],";margin:",[0,8]," 0 0;max-width:",[0,360],";overflow:hidden}\n.",[1],"tag-wrap wx-text{border:",[0,1]," solid #5678a833;border-radius:",[0,4],";color:#5678a8;font-size:",[0,22],";font-weight:400;line-height:",[0,24],";margin-bottom:",[0,4],";margin-right:",[0,4],";overflow:hidden;padding:",[0,2]," ",[0,4],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"foot2{background-color:#fce6e6;border-radius:",[0,8],";display:flex;justify-content:space-between;justify-self:flex-end;margin-top:auto;padding-left:",[0,6],";position:relative}\n.",[1],"foot2 .",[1],"discount_text{bottom:",[0,49],";left:",[0,2],";position:absolute}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mktshelves/legaocards/replayNormal/replayNormal.wxss:1:4816)",{path:"./pages/mktshelves/legaocards/replayNormal/replayNormal.wxss"});
}$gwx35_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_1 || [];
function gz$gwx35_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_1=true;
var x=['./pages/mktshelves/product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_1_1()
var aVL=_n('view')
_(r,aVL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/product/index.wxml'] = [$gwx35_XC_1, './pages/mktshelves/product/index.wxml'];else __wxAppCode__['pages/mktshelves/product/index.wxml'] = $gwx35_XC_1( './pages/mktshelves/product/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/mktshelves/product/index.wxss'] = setCssToHead([],undefined,{path:"./pages/mktshelves/product/index.wxss"});
}