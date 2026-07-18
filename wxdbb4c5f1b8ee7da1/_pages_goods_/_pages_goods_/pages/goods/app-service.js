var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/goods/buy.json'] = {"navigationBarTitleText":"提交订单","usingComponents":{}};
		__wxAppCode__['pages/goods/order-detail.json'] = {"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/goods/order-result.json'] = {"navigationBarTitleText":"支付结果","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/goods/pay-result/virtual-goods.json'] = {"navigationBarTitleText":"支付结果","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/goods/refund/apply.json'] = {"navigationBarTitleText":"申请退款","usingComponents":{}};
		__wxAppCode__['pages/goods/refund/detail.json'] = {"navigationBarTitleText":"退款详情","usingComponents":{}};
		__wxAppCode__['pages/goods/ticket-machine-pay.json'] = {"navigationBarTitleText":"支付","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/goods/buy.wxml"]=["./footer.wxml","./pages/goods/_coupon-item.wxml","./pages/goods/_notice.wxml","./pages/goods/_refund-tags.wxml","./tpl/deal.wxml","./tpl/papay-modal.wxml",];__WXML_DEP__["./pages/goods/order-detail.wxml"]=["./footer.wxml","./pages/goods/_cinema.wxml","./pages/goods/_notice.wxml","./pages/goods/_pack.wxml","./pages/goods/_refund-tags.wxml","./tpl/papay-modal.wxml",];__WXML_DEP__["./pages/goods/order-result.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/goods/pay-result/virtual-goods.wxml"]=["./footer.wxml","./tpl/goods/pay-result-default.wxml",];__WXML_DEP__["./pages/goods/refund/apply.wxml"]=["./footer.wxml","./tpl/_apply.wxml",];__WXML_DEP__["./pages/goods/refund/detail.wxml"]=["./footer.wxml","./tpl/_detail.wxml",];__WXML_DEP__["./pages/goods/ticket-machine-pay.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
function gz$gwx13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_1
__WXML_GLOBAL__.ops_cached.$gwx13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cinema-panel'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_1
}
function gz$gwx13_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_2)return __WXML_GLOBAL__.ops_cached.$gwx13_2
__WXML_GLOBAL__.ops_cached.$gwx13_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item'])
Z([a,[3,'scroll-view-stats coupon-item flex'],[[2,'?:'],[[7],[3,'showUseful']],[1,''],[1,' coupon-item-disabled']]])
Z([3,'b_movie_cjer2sft_mv'])
Z([a,[3,'b_movie_cjer2sft_mv_'],[[7],[3,'couponIndex']]])
Z([[9],[[9],[[9],[[8],'status',[[7],[3,'showUseful']]],[[8],'type',[[7],[3,'type']]]],[[8],'index',[[7],[3,'couponIndex']]]],[[8],'custom',[[9],[[8],'couponId',[[7],[3,'code']]],[[8],'amount',[[7],[3,'value']]]]]])
Z([[2,'==='],[[7],[3,'tag']],[1,1]])
Z([[7],[3,'labelType']])
Z([[7],[3,'showRules']])
Z(z[7])
Z([[7],[3,'rules']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_2);return __WXML_GLOBAL__.ops_cached.$gwx13_2
}
function gz$gwx13_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_3)return __WXML_GLOBAL__.ops_cached.$gwx13_3
__WXML_GLOBAL__.ops_cached.$gwx13_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-panel'])
Z([[6],[[7],[3,'promptInfo']],[3,'length']])
Z([[7],[3,'promptExtendInfo']])
Z([[2,'&&'],[[6],[[7],[3,'promptExtendInfo']],[3,'frontJumpUrl']],[[6],[[7],[3,'promptExtendInfo']],[3,'jumpDesc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_3);return __WXML_GLOBAL__.ops_cached.$gwx13_3
}
function gz$gwx13_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_4)return __WXML_GLOBAL__.ops_cached.$gwx13_4
__WXML_GLOBAL__.ops_cached.$gwx13_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pack-panel'])
Z([[6],[[7],[3,'menus']],[3,'length']])
Z([3,'pack'])
Z([[7],[3,'menus']])
Z([[6],[[7],[3,'pack']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_4);return __WXML_GLOBAL__.ops_cached.$gwx13_4
}
function gz$gwx13_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_5)return __WXML_GLOBAL__.ops_cached.$gwx13_5
__WXML_GLOBAL__.ops_cached.$gwx13_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund-tags'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'refundTag']],[3,'supportAutoRefund']],[1,1]],[[2,'||'],[[2,'!'],[[7],[3,'unUsed']]],[[2,'!'],[[6],[[7],[3,'refundTag']],[3,'unionPromotion']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_5);return __WXML_GLOBAL__.ops_cached.$gwx13_5
}
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={"p_./pages/goods/buy.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/goods/buy.wxml']={};
f_['./pages/goods/buy.wxml']['buy'] =f_['./pages/goods/buy.wxs'] || nv_require("p_./pages/goods/buy.wxs");
f_['./pages/goods/buy.wxml']['buy']();

f_['./pages/goods/buy.wxs'] = nv_require("p_./pages/goods/buy.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_transformFenToYuan(nv_num){if (!nv_num){return(0)};return((nv_num / 100))};nv_module.nv_exports.nv_transformFenToYuan = nv_transformFenToYuan;return nv_module.nv_exports;}

var x=['./pages/goods/_cinema.wxml','./pages/goods/_coupon-item.wxml','./pages/goods/_notice.wxml','./pages/goods/_pack.wxml','./pages/goods/_refund-tags.wxml'];d_[x[0]]={}
d_[x[0]]["cinema-panel"]=function(e,s,r,gg){
var z=gz$gwx13_1()
var b=x[0]+':cinema-panel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/goods/_cinema.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["coupon-item"]=function(e,s,r,gg){
var z=gz$gwx13_2()
var b=x[1]+':coupon-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/goods/_coupon-item.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oD=_mz(z,'view',['class',1,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,7,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,8,e,s,gg)){xC.wxVkey=1
var hG=_v()
_(xC,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
if(_oz(z,10,oJ,cI,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return lK
}
hG.wxXCkey=2
_2z(z,9,oH,e,s,gg,hG,'item','index','')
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
var m1=function(e,s,r,gg){
var z=gz$gwx13_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["notice-panel"]=function(e,s,r,gg){
var z=gz$gwx13_3()
var b=x[2]+':notice-panel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/goods/_notice.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx13_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["pack-panel"]=function(e,s,r,gg){
var z=gz$gwx13_4()
var b=x[3]+':pack-panel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/goods/_pack.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,4,cF,fE,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,3,oD,e,s,gg,xC,'pack','index','')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx13_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["refund-tags"]=function(e,s,r,gg){
var z=gz$gwx13_5()
var b=x[4]+':refund-tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/goods/_refund-tags.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx13_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/_cinema.wxml'] = [$gwx13, './pages/goods/_cinema.wxml'];else __wxAppCode__['pages/goods/_cinema.wxml'] = $gwx13( './pages/goods/_cinema.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/_coupon-item.wxml'] = [$gwx13, './pages/goods/_coupon-item.wxml'];else __wxAppCode__['pages/goods/_coupon-item.wxml'] = $gwx13( './pages/goods/_coupon-item.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/_notice.wxml'] = [$gwx13, './pages/goods/_notice.wxml'];else __wxAppCode__['pages/goods/_notice.wxml'] = $gwx13( './pages/goods/_notice.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/_pack.wxml'] = [$gwx13, './pages/goods/_pack.wxml'];else __wxAppCode__['pages/goods/_pack.wxml'] = $gwx13( './pages/goods/_pack.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/_refund-tags.wxml'] = [$gwx13, './pages/goods/_refund-tags.wxml'];else __wxAppCode__['pages/goods/_refund-tags.wxml'] = $gwx13( './pages/goods/_refund-tags.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/_coupon-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},e=require("../../scripts/tpl");module.exports=e.extends({key:"couponItem",data:{showRules:!1},bindEvent:function(){},render:function(e){this.setData(t({},e))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/_coupon-item.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-pay-result/config/default-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={statusMap:{0:{iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchHook"},1:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchHook"},2:{iconType:"info",btnText:"重新购买",btnHandler:"back"},3:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchHook"}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-pay-result/config/default-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-pay-result/framework/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={data:{},onPullDownRefresh:function(){this.fetchHook().then(wx.stopPullDownRefresh,wx.stopPullDownRefresh)},fetchHook:function(){return this.pageConfig.hooksConfig.fetch.apply(this)},getUrlHook:function(){return this.pageConfig.getUrlHook.fetch.apply(this)},back:function(){wx.navigateBack()}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-pay-result/framework/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/cell/concat-help.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();module.exports={onGoToServicePortal:function(e){var o=this,r=this.reportError,a=t.$user.token;t.request().get("https://m.maoyan.com/mtcsportal/getPortalUrl").query({appkey:"choose-maoyan_xunihuodong_H5",token:a}).end().then((function(e){if(e&&e.body){var a=e.body;if(a.success&&a.data&&a.data.url)return void t.goto("/pages/webview/webview?url="+encodeURIComponent(a.data.url))}o.toast("获取客服地址失败"),r({message:"获取虚拟商品信息失败-getPortalUrl-res",res:JSON.stringify(e)})})).catch((function(t){o.toast("获取客服地址失败"),r({message:"获取虚拟商品信息失败-getPortalUrl-catch",err:t,token:a})})),this.stats("b_movie_hww7gmpe_mc")}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/cell/concat-help.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/cell/link-cinema.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={onTapLinkToCinemaList:function(){var e=this.data.data.link;wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(e)}),this.stats("b_movie_8g234bwq_mc")}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/cell/link-cinema.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/cell/phone-cell.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={onPhoneInputChange:function(e){this.setForm({mobile:e.detail.value})}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/cell/phone-cell.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/cell/quantity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={onAdd:function(){var t=this,a=this.data,i=a.data,o=a.form,s=o.quantity+1;i.mindStock&&i.realLimit&&o.quantity===i.realLimit?this.toast("只剩"+i.realLimit+"个"):i.realLimit&&o.quantity===i.realLimit&&this.toast("已达到最大购买数量"),i.addButtonDisabled||(i.realLimit&&s===i.realLimit?this.setDataData({addButtonDisabled:!0}):this.setDataData({addButtonDisabled:!1}),this.setDataData({subtractDisabled:!1}),this.setForm({quantity:s}),wx.showToast({title:"正在请求数据",icon:"loading",mask:!0}),this.updateHook(!0,!1,!0).catch((function(a){t.handleError(a),t.reportError(a)})).then((function(){t.loading(!1)})))},onSubtract:function(){var t=this,a=this.data,i=a.data,o=a.form.quantity-1;if(!i.subtractDisabled){if(0===o)return void this.toast("购买数量不能小于1");this.setDataData({addButtonDisabled:!1}),this.setForm({quantity:o}),wx.showToast({title:"正在请求数据",icon:"loading",mask:!0}),this.updateHook(!1,!1,!0).catch((function(a){t.handleError(a),t.reportError(a)})).then((function(){t.loading(!1)}))}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/cell/quantity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/component/footer-button.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={onTapSubmit:function(t){this.submitPayHook.apply(this)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/component/footer-button.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/framework/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t};module.exports={data:{data:{},queries:{},form:{},pageConfig:{},cellList:[],fixedComponentList:[]},onShareAppMessage:function(t){return this.pageConfig.hooksConfig.share.apply(this,t)},fetchHook:function(){var t=this.pageConfig.hooksConfig;t&&t.fetch&&t.fetch.apply(this)},updateHook:function(){return this.pageConfig.hooksConfig.update.apply(this)},submitPayHook:function(){this.pageConfig.hooksConfig.submitPay.apply(this)},setForm:function(o){this.setData({form:t({},this.data.form,o)})},setDataData:function(o){this.setData({data:t({},this.data.data,o)})},getCellAndFixedComponentList:function(){var o=this.data.pageConfig,n=o.cellConfig||[],i=o.fixedComponentConfig||[],e=function(o){var n=o.cellType,i=o.componentType;return t({},o.props,{cellType:n,componentType:i})},a=n.map(e),f=i.map(e);this.setData({cellList:a,fixedComponentList:f})},triggerEventInvoke:function(t){var o=t.currentTarget.dataset.fname;this.pageConfig.functionConfig[o]&&this.pageConfig.functionConfig[o].call(this,t)},functionInvoke:function(t,o){this.pageConfig.functionConfig[t]&&this.pageConfig.functionConfig[t].apply(this,o||[])},pageShowHook:function(){this.pageConfig.hooksConfig.onShow.apply(this)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/framework/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/fetch-goods-order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var r=e.apply(this,arguments);return new Promise((function(e,t){return function n(o,a){try{var u=r[o](a),s=u.value}catch(e){return void t(e)}if(!u.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}var r,t=(r=e(regeneratorRuntime.mark((function e(r){var t,n,a,u=this;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.options,r){e.next=3;break}return e.abrupt("return");case 3:return t=o.$user,n=o.$uuidV2,a=void 0,e.next=7,o.request().post("/goods/trade/order/"+r+"/wx/pay/request.json").header("token",t.token).query({uuid:n}).send({userid:o.$user.userId,channelId:o.channelId,clientType:4,ci:o.$location.city?o.$location.city.id:1,openid:o.$user.openId,wxAppId:o.appId,disOrderId:r,lat:o.$location.latitude,lng:o.$location.longitude}).host("api").ta().end().catch((function(e){u.reportError({message:"获取待支付订单支付信息失败",res:JSON.stringify(e)}),a=new Error(e)}));case 7:if(!((a=e.sent)&&a.body&&a.body.success)){e.next=10;break}return e.abrupt("return",a.body.data);case 10:return e.abrupt("return",a);case 11:case"end":return e.stop()}}),e,this)}))),function(e){return r.apply(this,arguments)}),n=function(){var r=e(regeneratorRuntime.mark((function e(){var r,t,n,a,u,s=this;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.options,t=this.data,n=o.$user,a=o.channelId,e.next=4,o.request().get("/goods/trade/queryPendingOrder.json").query({userId:n.userId,channelId:a,dealId:r.dealId,categoryId:t.data.category}).header({token:n.token}).host("api").ta().end().catch((function(e){s.reportError({message:"获取待支付订单失败",res:JSON.stringify(e)})}));case 4:if(!((u=e.sent)&&u.body&&u.body.success)){e.next=7;break}return e.abrupt("return",u.body.data);case 7:return this.reportError({message:"获取待支付订单失败",res:JSON.stringify(u)}),e.abrupt("return",null);case 9:case"end":return e.stop()}}),e,this)})));return function(){return r.apply(this,arguments)}}(),o=getApp();module.exports={fetchPayInfo:t,fetchWaitToPayOrder:n}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/fetch-goods-order.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/fetch-mobile.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();module.exports={fetchMobile:function(){var o=this;if(e.$user.mobile){var r=e.$user.mobile;this.setForm({mobile:r})}else e.request().get("/profile?token="+e.$user.token).end().then((function(e){if(e.body&&e.body.hasOwnProperty("mobile")){var r=e.body.mobile;r&&o.setForm({mobile:r})}else o.reportError({message:"goods/submit-order - fetchMobile: res error, failed to get mobile",res:JSON.stringify(e)},{report:!0})})).catch((function(e){o.reportError({message:"goods/submit-order - fetchMobile: "+e.name+", failed to get mobile",err:e},{report:!0})}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/fetch-mobile.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/fetch-virtual-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function i(r,n){try{var o=t[r](n),s=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}var t,a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},i=(t=e(regeneratorRuntime.mark((function e(){var t,i,o,s,l,c,d,u,m,p,y,f,g,h,D,k,I,v,b,P,N,x,T,w,C,L,O=this;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=this.options,i=r.$user,o=i.token,s=i.userId,l=r.isIphone?1:2,c=t.ci||(r.$location.city?r.$location.city.id:1),d=t.lng||r.getPropSafely("$location.longitude",r,""),u=t.lat||r.getPropSafely("$location.latitude",r,""),m={dealId:t.dealId,cinemaId:t.cinemaId,channelId:70001,userId:s,uuid:r.$uuidV2,ci:c,spike:1===Number(t.spike)?1:0},e.next=9,r.request().post("/goods/queryDealById.json").query(m).host("api").ta().end().catch((function(e){O.reportError({message:"获取虚拟商品信息失败-queryDealById-catch",err:e,params:a({},m,{token:o})})}));case 9:if(p=e.sent,(y=r.getPropSafely("body.data",p,void 0))&&y.dealDetail){e.next=16;break}return this.toast("获取商品信息失败"),this.reportError({message:"获取虚拟商品信息失败-queryDealById-res",res:JSON.stringify(p)}),this.setDataData({loading:!1,error:!0}),e.abrupt("return");case 16:return f=y.dealDetail.category,g={category:f,clientType:r.clientType,dealId:t.dealId,cinemaId:t.cinemaId,channelId:70001,userId:s,uuid:r.$uuidV2,promotionId:y.dealDetail.promotionId,price:y.dealDetail.price,ci:c,platform:l,spike:Number(t.spike)?Number(t.spike):0},e.next=20,r.request().post("/gprice/preOrder.json").query(g).host("api").ta().end().catch((function(e){O.reportError({message:"获取虚拟商品信息失败-preOrder-catch",err:e,params:a({},g,{token:o})})}));case 20:if(h=e.sent,(D=r.getPropSafely("body.data",h,void 0))&&D.dealBrief){e.next=27;break}return this.toast("获取商品信息失败"),this.reportError({message:"获取虚拟商品信息失败-preOrder-res",res:JSON.stringify(h)}),this.setDataData({loading:!1,error:!0}),e.abrupt("return");case 27:k=D.dealBrief,I=D.pricePackage,v=this.data.data,b=a({},v,{category:f,title:k.title,price:k.originPrice,allNeedPay:I.allNeedPay,value:k.value,imageUrl:k.imageUrl,introduction:y.dealDetail.detailData||"",staticIntroduction:y.dealDetail.staticDetailData||"",promotionId:y.dealDetail.promotionId,loading:!1}),5===k.discount?b.tagText="半价":k.discount<=8&&k.discount>=1&&(b.tagText=k.discount+"折"),b.isSpike=1===Number(t.spike),b.isSpike&&k.value&&I.allNeedPay&&(P=Math.ceil(I.allNeedPay/k.value*100)/10,b.tagText=P+"折"),y.dealDetail.dynamicEndTime?b.validateTime="详情见下方【使用须知】":(N=n.formatDate(new Date(k.verifyBeginTime),"yyyy-MM-dd"),x=n.formatDate(new Date(k.verifyEndTime),"yyyy-MM-dd"),b.validateTime=N+" 至 "+x),1===k.cityCount?(T=Object.keys(k.cityCinemaInfo),w=k.cityCinemaInfo[T[0]],C=[T[0]],1===k.cinemaCount?C[1]=w[0].cinemaName:(C[1]=k.cinemaCount+"家影院",b.showGoToCinemaListLink=!0),b.suitableCinema=C.join(" | ")):(b.suitableCinema=k.cityCount+"个城市"+k.cinemaCount+"家影院",b.showGoToCinemaListLink=!0),L="?dealId="+t.dealId+"&lng="+d+"&lat="+u+"&ci="+c,b.link="https://m.maoyan.com/virtualgoods/cinema"+L,y.dealDetail.canBuy||(b.sellout=!0,b.addButtonDisabled=!0,b.subtractDisabled=!0),b.limit=k.limitPerUser,0===k.limitPerUser?0===k.maxNumber?b.realLimit=void 0:(b.realLimit=k.stockNumber,b.mindStock=!0):0===k.maxNumber?b.realLimit=k.limitPerUser:k.stockNumber<b.limit?(b.realLimit=k.stockNumber,b.mindStock=!0):b.realLimit=b.limit,1===b.realLimit&&(b.addButtonDisabled=!0),this.setDataData(a({},b));case 43:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)}),r=getApp(),n=require("../../../../../scripts/utils");module.exports={fetchHook:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.apply(t);case 2:case"end":return e.stop()}}),e,t)})))()},fetchPreOrder:i}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/fetch-virtual-goods.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/share-virtual-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={shareHook:function(e){var t=this.options,a=t.dealId,i=t.cinemaId,o=this.data.data,s=o.imageUrl,r=o.title,d="/pages/goods/submit-order/virtual-goods?type=virtualgoods&pagesource=share&dealId="+a+"&cinemaId="+i,n=s&&s.split("@")[0]+"@160h";this.stats("b_movie_hba47c3g_mc");var c={title:r,path:"pages/movie/index?redirect="+encodeURIComponent(d)};return n&&(c.imageUrl=n),c}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/share-virtual-goods.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/submit-pay-virtual-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,o,a){var s=this;if(e){var i=this;return new Promise((function(c,u){var d=n({},JSON.parse(e),{success:function(e){r.call(s,t,a)},complete:function(r){r.errMsg&&-1!==r.errMsg.indexOf("cancel")?i.functionInvoke("cancelDealPay",[r,t]):s.reportError({message:"获取虚拟商品信息失败-requestPay-ret",ret:JSON.stringify(r),params:{url:e,disOrderId:t,priceChangeTips:o}}),c(r)}});o?wx.showModal({content:o,showCancel:!0,confirmText:"知道了",success:function(e){e.confirm?wx.requestPayment(d):e.cancel&&i.functionInvoke("cancelDealPay",[e,t])}}):wx.requestPayment(d)}))}}function r(e,r){var t="/pages/goods/pay-result/virtual-goods?disOrderId="+e+"&isVirtualGoods=true&pagesource="+r;wx.navigateTo({url:t})}var t,n=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e},o=(t=function(e){return function(){var r=e.apply(this,arguments);return new Promise((function(e,t){return function n(o,a){try{var s=r[o](a),i=s.value}catch(e){return void t(e)}if(!s.done)return Promise.resolve(i).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(i)}("next")}))}}(regeneratorRuntime.mark((function t(){var o,s,i,c,u,d,p,l,f,h,m,y,g,v=this;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=this.data,s=this.options,i=s.dealId,c=s.cinemaId,u=s.spike,d=o.data,p=d.promotionId,l=d.allNeedPay,f=o.form.quantity,h=a.openPlatform.get(),this.setTag("movie",{c_movie_fgccz04w:{bid:"b_movie_6f80fc6g_mc",buy_count:f}}),this.stats("b_movie_6f80fc6g_mc",{pagesource:this.options.pagesource,buy_count:f,custom:{buy_count:f}}),t.next=9,a.deviceInfoByQQ(this.riskParamEv).catch((function(e){return v.reportError(e)}));case 9:return m=t.sent,y={userPhone:a.$user.mobile,dealList:JSON.stringify([{dealId:i,quantity:f,promotionId:p}]),cinemaId:c,payMoney:l,openid:a.$user.openId,channelId:a.channelId,clientType:"wechat_small_program",ci:a.$location.city?a.$location.city.id:1,wxAppId:a.appId,deviceInfoByQQ:m,useDiscountCard:!1,goodsVouchers:"[]",bizInfo:"{}",spike:1===Number(u)?1:0},h&&h.extChannelId&&(y.merCode=h.extChannelId,h.extUserId&&(y.merUserId=h.extUserId)),g={userid:a.$user.userId,client:"iphone",uuid:a.$uuidV2||a.$user.openId},t.abrupt("return",a.request().post("/trade/submitSellOrder.json").header("token",a.$user.token).header("content-type","application/x-www-form-urlencoded").query(g).send(y).host("api").ta().end().then((function(t){if(!t.body.success){var n=t.body,o=n.errCode,a=n.errMsg;return o&&1e4===o?wx.showModal({content:a,showCancel:!1,confirmText:"知道了",success:function(){v.functionInvoke("fetchCalPrice")}}):v.toast(a||"您的网络好像不太给力，请稍后重试"),void v.reportError({message:"获取虚拟商品信息失败-submitpay-res",res:JSON.stringify(t)})}var s=t.body.data,i=s.priceChangeTips,c=s.url,u=s.disOrderId,d=s.payCode;if(503!==s.fallBackStatus){try{v.stats("order","b_movie_x85ijpwh_bo",{pagesource:v.options.pagesource,order_id:u})}catch(t){}return d?r(u,v.options.pagesource):e.call(v,c,u,i,v.options.pagesource)}wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1})})).catch((function(e){v.functionInvoke.call(v,"fetchCalPrice"),v.handleError(e),v.reportError({message:"获取虚拟商品信息失败-submitpay-catch",err:e,params:n({},y,{queryParams:g})})})));case 14:case"end":return t.stop()}}),t,this)}))),function(){return t.apply(this,arguments)}),a=getApp();module.exports={submitPayHook:o,requestPay:e}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/submit-pay-virtual-goods.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/update-virtual-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=(e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function a(n,o){try{var i=t[n](o),u=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(u).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(u)}("next")}))}}(regeneratorRuntime.mark((function e(){var t,a,n,o,i,u,c,d,s,p,m,y,h,f=this;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=this.options,a=this.data,n=r.$user,o=n.token,i=n.userId,u=t.dealId,c=t.cinemaId,d=a.data,s=d.promotionId,p=d.price,m=d.category,y=a.form.quantity,h={dealId:u,promotionId:s||0,price:p,quantity:y,channelId:r.channelId,category:m,withDiscountCard:!1,needRecommend:!1,discountCardPromotionId:0,cinemaId:c,uuid:r.$uuidV2,userId:i,voucherList:"[]"},e.abrupt("return",r.request().get("/gprice/goodsPrice.json").header({token:o,"x-ta":1}).query(h).proxy("api").end().then((function(e){if(e.body&&e.body.data&&e.body.data.pricePackage){var t=e.body.data;f.setDataData({allNeedPay:t.pricePackage.allNeedPay}),f.setForm({quantity:t.pricePackage.quantity})}else{var r=e.body.errMsg;r&&f.toast(r||"刷新价格失败"),f.reportError({message:"获取虚拟商品信息失败-update-res",res:JSON.stringify(e)})}})).catch((function(e){f.reportError({message:"获取虚拟商品信息失败-update-catch",err:e,params:{params:h,token:o}})})));case 7:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),r=getApp();module.exports={updateHook:t}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/update-virtual-goods.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/validate-default.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={validatePhone:function(s){return s?/^1([0-9]){10}$/.test(""+s)?{success:!0}:{success:!1,message:"请录入正确手机号！"}:{success:!1,message:"请录入手机号"}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/validate-default.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/goods/scripts/goods-submit-order/hook/virtual-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(a,i){try{var o=t[a](i),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}function t(){var e=this,t=this,r=this.data.data.$orderInfo;if(r){this.$timer&&u.clear(this.$timer);var n=r.orderTime+9e5-Date.now();if(n<=0)return void o.call(t,!1);this.$timer=this.$timer||"toPay",u.initObj(this.$timer,{remainTime:n},["remainTime"],(function(n){if(n.remainTime_over)return u.clear(e.$timer),e.setData({pageStyle:""}),e.setDataData({$orderInfo:null}),void o.call(t,!1);r.countDown=n.remainTime_cd,r.countDown.over=n.remainTime_over,e.setDataData({$orderInfo:r})}))}}function r(){this.setData({pageStyle:""}),this.setDataData({$orderInfo:null}),u.clear(this.$timer),this.$timer=null}var n,a=(n=e(regeneratorRuntime.mark((function e(){var r,n=this;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,d.apply(this);case 2:(r=e.sent)&&r.orderId&&(this.setData({pageStyle:"margin-top: 70rpx"}),this.setDataData({$orderInfo:r}),setTimeout((function(){t.apply(n)})));case 4:case"end":return e.stop()}}),e,this)}))),function(){return n.apply(this,arguments)}),i=function(){var t=e(regeneratorRuntime.mark((function e(){var t,n,a,i,o,s,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.repayIng){e.next=2;break}return e.abrupt("return");case 2:return this.setTag("movie",{c_movie_fgccz04w:{bid:"b_movie_6f80fc6g_mc",buy_count:1}}),this.stats("b_movie_6f80fc6g_mc",{pagesource:this.options.pagesource,buy_count:1,custom:{buy_count:1}}),this.repayIng=!0,t=this.data.data.$orderInfo,n=this.options.pagesource,e.next=9,h.call(this,t.orderId);case 9:if(a=e.sent,this.repayIng=!1,!a||!a.url){e.next=20;break}return i=a.url,o=a.disOrderId,s=a.priceChangeTips,this.stats("order","b_movie_x85ijpwh_bo",{pagesource:this.options.pagesource,order_id:o}),e.next=16,m.call(this,i,o,s,n);case 16:(c=e.sent)&&-1!==c.errMsg.indexOf("ok")&&r.call(this),e.next=21;break;case 20:this.toast(a&&a.error?a.error.message:"获取订单支付参数失败");case 21:case"end":return e.stop()}}),e,this)})));return function(){return t.apply(this,arguments)}}(),o=function(){var t=e(regeneratorRuntime.mark((function e(t){var n,a,i,o,s,u,p=this;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.cancelRepayIng){e.next=3;break}return this.toast("正在取消订单"),e.abrupt("return");case 3:this.cancelRepayIng=!0,n=this.data,a=c.$user,i=a.userId,o=a.token,s=n.data.$orderInfo,u=s.orderId,c.request().get("/ordercenter/release.json").query({orderId:u,userId:i,token:o}).host("api").ta().end().then((function(e){p.cancelRepayIng=!1;var n=e.body||{};n.success?(t&&p.toast("订单已取消"),r.call(p)):(t&&p.toast(e.body.errMsg||"订单取消失败"),2===n.code&&r.call(p))})).catch((function(e){p.cancelRepayIng=!1,t&&p.toast("订单取消失败"),p.reportError({message:"删除待支付订单失败",res:JSON.stringify(e)})}));case 9:case"end":return e.stop()}}),e,this)})));return function(e){return t.apply(this,arguments)}}(),s=function(){var t=e(regeneratorRuntime.mark((function e(t,r){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.call(this,r);case 2:case"end":return e.stop()}}),e,this)})));return function(e,r){return t.apply(this,arguments)}}(),c=getApp(),u=require("../../../../../scripts/countdown"),p=require("./fetch-virtual-goods").fetchHook,f=require("./fetch-goods-order"),h=f.fetchPayInfo,d=f.fetchWaitToPayOrder,m=require("./submit-pay-virtual-goods").requestPay;module.exports={fetchHook:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.apply(t);case 2:return e.next=4,a.apply(t);case 4:case"end":return e.stop()}}),e,t)})))()},onShow:function(){var r=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.$timer&&t.apply(r);case 1:case"end":return e.stop()}}),e,r)})))()},repayPreOrder:i,cancelRepay:o,cancelPay:s}}();
},{isPage:false,isComponent:false,currentFile:'pages/goods/scripts/goods-submit-order/hook/virtual-goods.js'});$gwx13_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_0 || [];
function gz$gwx13_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isPackage']])
Z([3,'container'])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'promotionInfo']]],[[10],[[7],[3,'goods']]]],[[10],[[7],[3,'dealBrief']]]],[[8],'hideBuyBtn',[1,1]]],[[8],'notDisplaySoldNumber',[1,1]]])
Z([3,'deal-item'])
Z([[6],[[7],[3,'groupList']],[3,'length']])
Z([3,'availableGroupItem'])
Z([[7],[3,'groupList']])
Z([3,'onChooseGroup'])
Z(z[5])
Z([a,[3,' '],[[6],[[7],[3,'availableGroupItem']],[3,'quantity']]])
Z([[8],'availableGroupItem',[[7],[3,'availableGroupItem']]])
Z([3,'group-item'])
Z([[7],[3,'isOnlineMovie']])
Z(z[1])
Z([3,'header-panel'])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'promotionInfo']]],[[10],[[7],[3,'goods']]]],[[10],[[7],[3,'dealBrief']]]],[[8],'hideBuyBtn',[1,1]]],[[8],'notDisplaySoldNumber',[1,1]]],[[8],'hideOriginPrice',[1,1]]])
Z(z[3])
Z([[7],[3,'isOnlineMovieGroup']])
Z([[2,'!'],[[7],[3,'isOnlineMovieGroup']]])
Z([[6],[[7],[3,'promotionInfo']],[3,'priceCells']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'cellType']],[1,1]])
Z([[2,'&&'],[[7],[3,'goods']],[[7],[3,'dealBrief']]])
Z([3,'container deal-submit-order'])
Z([3,'panel panel-top header-panel'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'promotionInfo']]],[[10],[[7],[3,'goods']]]],[[10],[[7],[3,'bid']]]],[[10],[[7],[3,'dealBrief']]]],[[8],'hideBuyBtn',[1,1]]],[[8],'isCloudCinema',[[7],[3,'isCloudCinema']]]],[[8],'cloudCinemaDealTitle',[[7],[3,'cloudCinemaDealTitle']]]])
Z(z[3])
Z([[9],[[10],[[7],[3,'goods']]],[[8],'hideButton',[1,true]]])
Z([3,'refund-tags'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'goods']],[3,'menus']],[3,'length']],[[2,'!'],[[7],[3,'isCloudCinema']]]])
Z([3,'pack'])
Z([[6],[[7],[3,'goods']],[3,'menus']])
Z([[6],[[7],[3,'pack']],[3,'title']])
Z([[6],[[7],[3,'pack']],[3,'items']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'upgradeInfo']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'upgradeInfo']],[3,'length']],[1,0]]])
Z([3,'upgradeChoice'])
Z([[6],[[7],[3,'item']],[3,'upgradeInfo']])
Z([3,'onChooseDealItem'])
Z([a,[3,'pack-upgrade-tag '],[[2,'?:'],[[6],[[7],[3,'upgradeChoice']],[3,'selected']],[1,'pack-upgrade-tag-chosen'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'itemId']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'id']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'raisePrice']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'tag']])
Z([3,'panel order-panel'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'balanceCardVO']],[[6],[[7],[3,'balanceCardVO']],[3,'display']]],[[2,'!'],[[6],[[7],[3,'balanceCardVO']],[3,'justCalSeat']]]])
Z([[6],[[6],[[7],[3,'promotionInfo']],[3,'activityPriceInfo']],[3,'activityId']])
Z(z[19])
Z(z[20])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'voucherStatus']],[1,1]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'promotionInfo']],[3,'discountCardPriceInfo']],[3,'discountCardPromotionId']],[[2,'=='],[[6],[[6],[[7],[3,'promotionInfo']],[3,'discountCardPriceInfo']],[3,'discountCardStatus']],[1,1]]])
Z([[6],[[6],[[7],[3,'promotionInfo']],[3,'discountCardPriceInfo']],[3,'discountCardReduceMoney']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'promotionInfo']],[3,'discountCardPriceInfo']],[3,'discountCardPromotionId']],[[2,'=='],[[6],[[6],[[7],[3,'promotionInfo']],[3,'discountCardPriceInfo']],[3,'discountCardStatus']],[1,2]]])
Z([3,'gotoMembercard'])
Z([[6],[[6],[[7],[3,'promotionInfo']],[3,'discountCardPriceInfo']],[3,'discountCardTag']])
Z([[2,'!'],[[7],[3,'isCloudCinema']]])
Z([[10],[[7],[3,'dealBrief']]])
Z([3,'notice-panel'])
Z([[10],[[7],[3,'papayModal']]])
Z([3,'papay-modal'])
Z([3,'formSubmit'])
Z([3,'submit-block'])
Z([3,'true'])
Z([[2,'||'],[[2,'!='],[[6],[[7],[3,'pricePackage']],[3,'allReducePay']],[1,0.00]],[[2,'!='],[[6],[[7],[3,'pricePackage']],[3,'allReducePay']],[1,0]]])
Z([[6],[[7],[3,'modal']],[3,'snackDiscountModal']])
Z([3,'hideSnackDiscountModal'])
Z([[6],[[7],[3,'modal']],[1,'overlay-snackDiscountModal']])
Z([3,'doNothing'])
Z([3,'voucher'])
Z(z[62])
Z([3,'voucher-content'])
Z([[6],[[7],[3,'voucherList']],[3,'length']])
Z([3,'viewReport'])
Z([3,'couponIndex'])
Z([[7],[3,'voucherList']])
Z([3,'code'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'couponIndex',[[7],[3,'couponIndex']]]])
Z([3,'coupon-item'])
Z([[6],[[7],[3,'modal']],[3,'balanceCard']])
Z([3,'hideBalanceCardModal'])
Z(z[65])
Z([[6],[[7],[3,'modal']],[1,'overlay-balanceCard']])
Z(z[65])
Z([3,'goods-balancecard-box'])
Z(z[76])
Z([3,'balanceCardModal'])
Z([[2,'&&'],[[7],[3,'balanceCardList']],[[6],[[7],[3,'balanceCardList']],[1,0]]])
Z([3,'balanceCardIndex'])
Z([[7],[3,'balanceCardList']])
Z([3,'onTapMaoyanBalanceCardItem'])
Z([a,[3,'flex flex-row-center balancecard-card-wrap '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'available']],[1,''],[1,'disabled']]])
Z([[7],[3,'balanceCardIndex']])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'selected']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'available']]]])
Z([[10],[[7],[3,'balanceCardVO']]])
Z(z[83])
Z([3,'messageModalHandler'])
Z([3,'modal-tag'])
Z([3,'知道了'])
Z([[2,'!'],[[7],[3,'isShowMessageModal']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_0=true;
var x=['./pages/goods/buy.wxml','_refund-tags.wxml','../../tpl/deal.wxml','_notice.wxml','../../tpl/papay-modal.wxml','./_coupon-item.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["balanceCardModal"]=function(e,s,r,gg){
var z=gz$gwx13_XC_0_1()
var b=x[0]+':balanceCardModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/goods/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,84,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',87,'class',1,'data-index',2],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,90,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,91,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,92,cF,fE,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,86,oD,e,s,gg,xC,'item','balanceCardIndex','')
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
var z=gz$gwx13_XC_0_1()
var hG=e_[x[0]].i
var oH=e_[x[0]].j
_ai(hG,x[1],e_,x[0],1,1)
_ai(hG,x[2],e_,x[0],1,34)
_ai(hG,x[3],e_,x[0],1,69)
_ai(hG,x[4],e_,x[0],1,97)
_ai(hG,x[5],e_,x[0],1,139)
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',1,e,s,gg)
var eN=_v()
_(aL,eN)
var bO=_oz(z,3,e,s,gg)
var oP=_gd(x[0],bO,e_,d_)
if(oP){
var xQ=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[0],1,1106)
var tM=_v()
_(aL,tM)
if(_oz(z,4,e,s,gg)){tM.wxVkey=1
var oR=_v()
_(tM,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'view',['bindtap',7,'class',1,'data-quantity',2],[],hU,cT,gg)
var lY=_v()
_(oX,lY)
var aZ=_oz(z,11,hU,cT,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,10,hU,cT,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,1465)
_(oV,oX)
return oV
}
oR.wxXCkey=2
_2z(z,6,fS,e,s,gg,oR,'availableGroupItem','index','')
}
tM.wxXCkey=1
_(cI,aL)
}
else if(_oz(z,12,e,s,gg)){cI.wxVkey=2
var b3=_n('view')
_rz(z,b3,'class',13,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',14,e,s,gg)
var f7=_v()
_(x5,f7)
var c8=_oz(z,16,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],1,2089)
var o6=_v()
_(x5,o6)
if(_oz(z,17,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
_(b3,x5)
var o4=_v()
_(b3,o4)
if(_oz(z,18,e,s,gg)){o4.wxVkey=1
var cAB=_v()
_(o4,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_v()
_(tEB,bGB)
if(_oz(z,20,aDB,lCB,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return tEB
}
cAB.wxXCkey=2
_2z(z,19,oBB,e,s,gg,cAB,'item','index','')
}
else{o4.wxVkey=2
}
o4.wxXCkey=1
_(cI,b3)
}
else if(_oz(z,21,e,s,gg)){cI.wxVkey=3
var oHB=_n('view')
_rz(z,oHB,'class',22,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',23,e,s,gg)
var cLB=_v()
_(fKB,cLB)
var hMB=_oz(z,25,e,s,gg)
var oNB=_gd(x[0],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[0],1,3614)
var oPB=_v()
_(fKB,oPB)
var lQB=_oz(z,27,e,s,gg)
var aRB=_gd(x[0],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[0],1,3826)
_(oHB,fKB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,28,e,s,gg)){xIB.wxVkey=1
var eTB=_v()
_(xIB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
if(_oz(z,31,xWB,oVB,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(oXB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_n('view')
var e8B=_v()
_(t7B,e8B)
if(_oz(z,33,o4B,c3B,gg)){e8B.wxVkey=1
var b9B=_v()
_(e8B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'view',['bindtap',36,'class',1,'data-item',2,'data-key',3],[],oBC,xAC,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,40,oBC,xAC,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,41,oBC,xAC,gg)){cGC.wxVkey=1
}
oFC.wxXCkey=1
cGC.wxXCkey=1
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=2
_2z(z,35,o0B,o4B,c3B,gg,b9B,'upgradeChoice','index','')
}
else{e8B.wxVkey=2
}
e8B.wxXCkey=1
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=2
_2z(z,32,o2B,xWB,oVB,gg,h1B,'item','index','')
cZB.wxXCkey=1
return oXB
}
eTB.wxXCkey=2
_2z(z,30,bUB,e,s,gg,eTB,'pack','index','')
}
var oHC=_n('view')
_rz(z,oHC,'class',42,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,43,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,44,e,s,gg)){aJC.wxVkey=1
}
var bMC=_v()
_(oHC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
if(_oz(z,46,oPC,xOC,gg)){hSC.wxVkey=1
var oTC=_v()
_(hSC,oTC)
if(_oz(z,47,oPC,xOC,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
}
hSC.wxXCkey=1
return fQC
}
bMC.wxXCkey=2
_2z(z,45,oNC,e,s,gg,bMC,'item','index','')
var tKC=_v()
_(oHC,tKC)
if(_oz(z,48,e,s,gg)){tKC.wxVkey=1
var cUC=_v()
_(tKC,cUC)
if(_oz(z,49,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
}
var eLC=_v()
_(oHC,eLC)
if(_oz(z,50,e,s,gg)){eLC.wxVkey=1
var oVC=_n('view')
_rz(z,oVC,'bindtap',51,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,52,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
_(eLC,oVC)
}
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
_(oHB,oHC)
var oJB=_v()
_(oHB,oJB)
if(_oz(z,53,e,s,gg)){oJB.wxVkey=1
var aXC=_v()
_(oJB,aXC)
var tYC=_oz(z,55,e,s,gg)
var eZC=_gd(x[0],tYC,e_,d_)
if(eZC){
var b1C=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
aXC.wxXCkey=3
eZC(b1C,b1C,aXC,gg)
gg.f=cur_globalf
}
else _w(tYC,x[0],1,8431)
}
var o2C=_v()
_(oHB,o2C)
var x3C=_oz(z,57,e,s,gg)
var o4C=_gd(x[0],x3C,e_,d_)
if(o4C){
var f5C=_1z(z,56,e,s,gg) || {}
var cur_globalf=gg.f
o2C.wxXCkey=3
o4C(f5C,f5C,o2C,gg)
gg.f=cur_globalf
}
else _w(x3C,x[0],1,8484)
var c6C=_mz(z,'form',['bindsubmit',58,'class',1,'reportSubmit',2],[],e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,61,e,s,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
_(oHB,c6C)
xIB.wxXCkey=1
oJB.wxXCkey=1
_(cI,oHB)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,62,e,s,gg)){oJ.wxVkey=1
var o8C=_mz(z,'view',['bindtap',63,'style',1],[],e,s,gg)
var c9C=_mz(z,'view',['catchtap',65,'class',1,'style',2],[],e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',68,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,69,e,s,gg)){lAD.wxVkey=1
var aBD=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',70],[],e,s,gg)
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_v()
_(xGD,fID)
var cJD=_oz(z,75,oFD,bED,gg)
var hKD=_gd(x[0],cJD,e_,d_)
if(hKD){
var oLD=_1z(z,74,oFD,bED,gg) || {}
var cur_globalf=gg.f
fID.wxXCkey=3
hKD(oLD,oLD,fID,gg)
gg.f=cur_globalf
}
else _w(cJD,x[0],1,9850)
return xGD
}
tCD.wxXCkey=2
_2z(z,72,eDD,e,s,gg,tCD,'item','couponIndex','code')
_(lAD,aBD)
}
else{lAD.wxVkey=2
}
lAD.wxXCkey=1
_(c9C,o0C)
_(o8C,c9C)
_(oJ,o8C)
}
var lK=_v()
_(r,lK)
if(_oz(z,76,e,s,gg)){lK.wxVkey=1
var cMD=_mz(z,'view',['bindtap',77,'catchtouchmove',1,'style',2],[],e,s,gg)
var oND=_mz(z,'view',['catchtap',80,'class',1,'style',2],[],e,s,gg)
var lOD=_v()
_(oND,lOD)
var aPD=_oz(z,94,e,s,gg)
var tQD=_gd(x[0],aPD,e_,d_)
if(tQD){
var eRD=_1z(z,93,e,s,gg) || {}
var cur_globalf=gg.f
lOD.wxXCkey=3
tQD(eRD,eRD,lOD,gg)
gg.f=cur_globalf
}
else _w(aPD,x[0],1,11848)
_(cMD,oND)
_(lK,cMD)
}
var bSD=_mz(z,'modal',['noCancel',-1,'bindconfirm',95,'class',1,'confirmText',2,'hidden',3],[],e,s,gg)
_(r,bSD)
_ic(x[6],e_,x[0],e,s,r,gg);
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
hG.pop()
hG.pop()
hG.pop()
hG.pop()
hG.pop()
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5]],ic:[x[6]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/buy.wxml'] = [$gwx13_XC_0, './pages/goods/buy.wxml'];else __wxAppCode__['pages/goods/buy.wxml'] = $gwx13_XC_0( './pages/goods/buy.wxml' );
	;__wxRoute = "pages/goods/buy";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/buy.js";define("pages/goods/buy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function a(n,o){try{var r=t[n](o),s=r.value}catch(e){return void i(e)}if(!r.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}function t(e,t){return e.price=Number(e.originPrice),e.imageUrl=e.imageUrl.replace(/(w.h\/)/,""),39===e.category||361===e.category?(e.recommendTag="在线观影",e.isRec=1,e.descList=[],e.validTime&&e.validTime.length&&e.descList.push("有效期："+e.validTime[0].content)):40===e.category?(e.descList=["尊享多平台优惠折扣"],e.isRec=1):41===e.category&&(e.descList=[],e.isRec=1,e.notices&&e.notices.length&&e.descList.push(e.notices[0].content),e.extraTag=t?"观影礼包":"观影券"),e}var i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},a=getApp(),n=(require("../../scripts/risk"),require("../../scripts/user"),require("../../scripts/utils").parseQuery),o=require("../../tpl/papay-modal"),r=require("../../tpl/deal"),s=require("../../scripts/utils"),c=require("../../scripts/config"),d={deal_id:"",cinemaid:"",pagesource:""},u={val_cid:"c_ze3ifqnf",val_val:d,unPayStatus:!1,data:{cinema:{cinemaId:0},bid:{pictureClickBid:"b_o3ozmzt5",plusClickBid:"b_90dlvex2",subtractBid:"b_8pe97sq8",discountCardBid:"b_17kx94tm",payClick:"b_65oqlobe"},goods:null,amount:1,subtractDisabled:!0,addDisabled:!1,hasShownAuth:!1,haveAppliedPapay:!1,isPackage:!1,groupList:[],paymentBtn:"立即支付",isOnlineMovie:!1,isOnlineMovieGroup:!1,upgradeItems:"",dealIdMap:{},upPayStatus:!1,balanceCardVO:{},selectedBalanceCardList:[]},onLoad:function(t){var i=this;return e(regeneratorRuntime.mark((function e(){var n,o,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i.options=t,e.prev=1,e.next=4,require.async("../cinemasub/scripts/modal.js");case 4:i.modal=e.sent,e.next=10;break;case 7:e.prev=7,e.t0=e.catch(1),i.reportError(e.t0);case 10:return!i.options.type||"online_video"!==i.options.type&&"group_buy"!==i.options.type||(1==i.options.u_profile?i.options.u_profile=1:i.options.u_profile=2,u.val_cid="c_movie_frpvs0i6",u.val_val={movie_id:i.options.movieId,userId:a.$user&&a.$user.userId?a.$user.userId:"",u_profile:i.options.u_profile,custom:{shopType:"online_video"===i.options.type?1:2,activity_id:i.options.activityId?i.options.activityId:"",utm_source:i.options.utm_source?i.options.utm_source:""}}),n=/ios/i.test(wx.getSystemInfoSync().system),i.setData({limitBuy:n&&"online_video"===i.options.type,cinema:{cinemaId:i.options.cinemaId}}),i.deal=new r({page:i}),o=a.$systemInfo.SDKVersion,s.compareVersion(o,"2.7.3")>0&&((c=i.getOpenerEventChannel()).on&&c.on("cloudCinemaParams",(function(e){var t=e||{},a=t.cloudCinemaDealTitle,n=t.helpUserRelationMaterialId,o=t.needAck,r=t.limitType,s=t.limitContent,c=t.seatAmount,d=t.cloudCinemaType,u=void 0===d?1:d,l=t.dimType,p=t.dimTypeDesc;i.options.helpUserRelationMaterialId=n,i.options.needAck=o,i.options.limitType=r,i.options.limitContent=s,i.options.seatAmount=c,i.options.cloudCinemaType=u,i.options.dimType=l,i.options.dimTypeDesc=p,i.setData({cloudCinemaDealTitle:a||""})}))),a.checkLogin((function(){i.updateCode(),i.fetchGoods(),i.modal(i,{dealDetailModal:{},snackDiscountModal:{},balanceCard:{}}),d.deal_id=t.dealId,d.cinemaid=t.cinemaId,d.pagesource=t.pagesource}),(function(){a.goto(-1)})),i.onSubmit=s.throttle(i.onSubmit.bind(i),1e3),i.onTapBalanceCard=s.throttle(i.onTapBalanceCard.bind(i),1e3),e.next=22,require.async("../../pages/order/scripts/papay").catch((function(e){}));case 22:i._papay=e.sent;case 23:case"end":return e.stop()}}),e,i,[[1,7]])})))()},queryPapay:function(){var e=this,t=3;!function i(){e._papay.queryPapay().then((function(a){var n=a.data,r=a.errMsg;if(clearTimeout(e.timeout),r)return e.toast(r);"wxpap"===n.payType&&--t>0&&(e.timeout=setTimeout(i,2e3)),e.setData({haveAppliedPapay:"SUCCESS"===n.result,paymentBtn:e.data.isOnlineMovie||"SUCCESS"!==n.result?"立即支付":"免密支付"}),"SUCCESS"===n.result&&(e.papayModal=new o,e.papayModal.on("payConfirm",e.submitPay))})).catch((function(t){e.handleError(t),e.reportError(t)}))}()},onShow:function(){this.__showPreviewPic?this.__showPreviewPic=!1:this.fetchGoods()},onHide:function(){this.papayModal&&this.onPapayCancel()},onUnload:function(){this.papayModal&&this.papayModal.off("payConfirm")},fetchGoods:function(){var e=this,t=this.options,i=t.dealId,n=t.cinemaId,o=t.spike,r=a.request().get("/goods/queryDealById.json").header("token",a.$user.token).query({uuid:a.$uuidV2,dealId:i,cinemaId:n,channelId:a.channelId,userid:a.$user.userId,ci:a.$location.city?a.$location.city.id:1,spike:1===Number(o)?1:0}).host("api").ta().end().then((function(t){if(t.body&&t.body.success){var i=t.body.data.dealDetail,o=41===i.category,r=39===i.category||361===i.category,s=361===i.category,c=51===i.category;i.imageUrl=a.img(i.imageUrl,750,398),i.price=a.price(i.price),i.value=a.price(i.value),i.promotionPrice=a.price(i.promotionPrice),i.secondTitleCut=!i.secondTitle||i.secondTitle.length<=52?i.secondTitle:i.secondTitle.slice(0,50)+"...";var d=["使用人数","预约提醒"];i.terms.length&&(i.terms=i.terms.filter((function(e){return!d.includes(e.title)})));var u=String("0").repeat(i.menus[0].items.length);i.menus.forEach((function(e){e.items.forEach((function(e){e.nameCut=e.name.length<=38?e.name:e.name.slice(0,36)+"..."}))}));var l=i.menus[0].dealIdMap||{};return l&&!e.data.isOnlineMovie&&e.stats("view","b_zi5h0i7k",{cinemaid:n}),e.setData({goods:i,isPackage:o,isOnlineMovie:r,isOnlineMovieGroup:s,isCloudCinema:c,upgradeItems:u,dealIdMap:l}),361===i.category&&e.setData({paymentBtn:"支付发起拼团"}),t.body.data}})).catch((function(t){e.data.goods?e.handleError(t):e.handleError(t,!0),e.reportError(t)}));return this.loading(!0),r.then((function(){return e.fetchPreOrder()})).catch((function(){})).then((function(){e.loading(!1)})),r},fetchPreOrder:function(){var e=this,t=this.options,i=t.dealId,n=t.cinemaId,o=t.seatAmount,r=t.spike,s=t.movieId,c=t.cloudCinemaType,d=this.data.goods,u=d.promotionId,l=d.category,p=d.price,h=this.data.isCloudCinema,m=a.isIphone?1:2;return a.request().post("/gprice/preOrder.json").query({uuid:a.$uuidV2,dealId:i,cinemaId:n,promotionId:u,category:l,price:p,channelId:a.channelId,withDiscountCard:1,ci:a.$location.city?a.$location.city.id:1,clientType:a.clientType,voucherList:[],needRecommend:!0,platform:m,memberType:this.options.vipDealType?this.options.vipDealType:0,quantity:h?o:1,spike:1===Number(r)?1:0,movieId:2==c?s:void 0,needRecommendBalanceCard:!0}).host("api").ta().end().then((function(t){var i=t.body.data,a=41==l,n=i.promotionInfo,o=n.activityPriceInfo,r=void 0===o?{}:o,s=(n.discountCardPriceInfo,n.priceText),c=n.promotionLogo,d=n.promotionPrice,u=n.memberPriceInfoVO,p=n.balanceCardVO,h=void 0===p?{}:p;if(!s||1!==r.withoutPromotionQuantity&&0!==r.activityId){if(i.dealBrief&&i.dealBrief.refundTag){var m=e.data.goods;m.refundTag=i.dealBrief.refundTag,u&&u.memberPrice&&1===u.memberStatus&&(m.memberPrice=u.memberPrice),e.setData({goods:m})}}else{var f=e.data.goods;e.toast(s),f.promotionLogo=c,f.promotionPrice=d,u&&u.memberPrice&&1===u.memberStatus&&(f.memberPrice=u.memberPrice);var y=["使用人数","预约提醒"];f.terms.length&&(f.terms=f.terms.filter((function(e){return!y.includes(e.title)}))),e.setData({goods:f})}var v=i.pricePackage,g="立即支付";0==Number(v.allNeedPay)&&(g="0元免费看");var I=h.balanceCardList?h.balanceCardList.filter((function(e){return e.selected})):[];I.length>0&&e.setData({selectedBalanceCardList:I}),e.setData({paymentBtn:g,balanceCardVO:h}),e.updatePrice(t.body.data,a)})).catch((function(t){e.handleError(t,!0),e.reportError(t)}))},fetchCalPrice:function(e,t){var i=this,n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],o=!(arguments.length>3&&void 0!==arguments[3])||arguments[3],r=a.$user.token,s=this.options,c=s.dealId,d=s.cinemaId,u=s.spike,l=this.data.goods,p=l.promotionId,h=l.category,m=l.price,f=this.data,y=f.amount,v=f.promotionInfo,g=f.selectedBalanceCardList,I=a.isIphone?1:2,b={uuid:a.$uuidV2,dealId:c,quantity:y,promotionId:0!==v.activityPriceInfo.activityId?p:0,category:h,price:m,channelId:a.channelId,cinemaId:d,withDiscountCard:this.withDiscountCard,discountCardPromotionId:v.discountCardPriceInfo.discountCardPromotionId,ci:a.$location.city?a.$location.city.id:1,clientType:a.clientType,voucherList:this.selectedVoucherList||[],needRecommend:!t,platform:I,spike:1===Number(u)?1:0,balanceCardAccountType:g.length>0?g[0].accountType:0,needRecommendBalanceCard:o};return this.options.memberType&&(b.memberType=this.options.memberType),this.clearCountDown(),a.request().get("/gprice/goodsPrice.json").header({token:r,"x-ta":1}).query(b).proxy("api").end().then((function(t){var a=t.body,o=a.data,r=a.errMsg;if(r)i.toast(r);else{var s=o.promotionInfo,c=s.activityPriceInfo,d=s.priceText,u=s.balanceCardVO;1===c.withoutPromotionQuantity&&e&&d&&i.toast(d),0==Number(o.pricePackage.allNeedPay)?i.setData({paymentBtn:"0元免费看"}):i.setData({paymentBtn:"立即支付"});var l=u.balanceCardList?u.balanceCardList.filter((function(e){return e.selected})):[];l.length>0&&i.setData({selectedBalanceCardList:l}),i.setData({balanceCardVO:u}),i.updatePrice(o,!1,n)}}))},gotoMembercard:function(){var e=this.data.promotionInfo;wx.navigateTo({url:this.formatDiscountCardPriceInfo(e.discountCardPriceInfo)})},formatDiscountCardPriceInfo:function(e){var t=decodeURIComponent(e.discountCardUrl).split("?"),i=t[0].split("/")[t[0].split("/").length-1],a=n(t[1]);return-1!==e.discountCardUrl.indexOf("http")&&(e.discountCardUrl="/pages/membercard/new-card?crystalCardId="+i+"&cinemaId="+a.cinemaId+"&originType="+a.originType+"&fromShow="+a.fromShow+"&source=goodsBuy&dealId="+this.options.dealId+"&index="+this.options.index+"&refer_page="+this.options.refer_page),e.discountCardUrl},updatePrice:function(e,i){var n=this,o=arguments.length>2&&void 0!==arguments[2]&&arguments[2];e.dealBrief=t(e.dealBrief,a.isIphone),o&&(e.dealBrief=this.data.dealBrief),e.amount=e.pricePackage.quantity;var r=e.promotionInfo,s=r.priceCells,c=r.discountCardPriceInfo,d=r.fullSubtraction,u=s[0],l=u.chosenVoucher,p=u.availableList;e.voucherList=p,i&&(e.groupList=d&&d.availableList?d.availableList:[]),e.voucherList.forEach((function(e){l.filter((function(t){return t.code===e.code})).length?e.selected=1:e.selected=0})),e.voucherList=e.voucherList.map((function(e){return n.getEndTime(e)})),i&&e.groupList&&e.groupList.length&&(e.groupList[0].chosen=!0,e.amount=e.groupList[0].quantity||1),this.withDiscountCard=c.withDiscountCard,this.selectedVoucherList=l,c.discountCardReduceMoney=Number(c.discountCardReduceMoney),this.setData(e,(function(){n.startCountDown()})),i&&1!=e.amount&&this.fetchCalPrice()},updateCode:function(){var e=this;delete this.data.code,a.wx2promiseify(wx.login).then((function(t){e.setData({code:t.code})}))},onSwitchDiscountCard:function(e){this.withDiscountCard=e.detail.value,this.fetchCalPrice(!1,!1,!0)},onAdd:function(){var e=this,t=this.options,i=t.dealId,a=t.cinemaId;this.stats("b_90dlvex2",{deal_id:i,cinemaid:a}),this.data.addDisabled||(this.setData({amount:this.data.amount+1}),this.updateActionStatus(),wx.showToast({title:"正在请求数据",icon:"loading",mask:!0}),this.fetchCalPrice(!0,!1,!0).catch((function(t){e.handleError(t),e.reportError(t)})).then((function(){e.loading(!1)})))},onSubtract:function(){var e=this,t=this.options,i=t.dealId,a=t.cinemaId;this.stats("b_8pe97sq8",{deal_id:i,cinemaid:a}),this.data.subtractDisabled||(this.setData({amount:this.data.amount-1}),this.updateActionStatus(),wx.showToast({title:"正在请求数据",icon:"loading",mask:!0}),this.fetchCalPrice(!1,!1,!0).catch((function(t){e.handleError(t),e.reportError(t)})).then((function(){e.loading(!1)})))},onChooseGroup:function(e){var t=e.currentTarget.dataset.quantity,i=this.data.groupList;i.forEach((function(e){e.chosen=!1,e.quantity==t&&(e.chosen=!0)})),this.setData({amount:t,groupList:i}),this.stats("b_23rsnkt4"),this.fetchCalPrice()},onChooseDealItem:function(e){var t=this.options.cinemaId,i=e.currentTarget.dataset,a=i.item,n=i.key,o=this.data,r=o.upgradeItems,s=o.dealIdMap,c=o.goods;r=0===a?n+r.substring(1,r.length):r.substring(0,a)+n+r.substring(a+1,r.length),this.options.dealId=s[r].dealId,this.fetchCalPrice(!1,!1,!0),c.menus[0].items[a].upgradeInfo.map((function(e){return e.selected=!1,e.id===n&&(e.selected=!0),e})),c.dealId=this.options.dealId,this.setData({upgradeItems:r,goods:c}),this.stats("b_580ikiyx",{cinemaid:t})},onSubmit:a.noRepeatPromise((function(e){return this.isGenerateOrder?void this.toast("订单已生成，请到订单详情完成支付"):this.unPayStatus?void this.toast("订单取消中，请稍后重试"):(this.riskParamEv=e,void(this.data.haveAppliedPapay?this.showPapayModal():this.submitPay()))})),submitPay:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i,n,o,r,s,c,d,u,l,p,h,m,f,y,v,g,I,b,C,T,w,P,_,D,x,S,M,k,L,O,B,E,q,R,A,U,V;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.options,n=i.cinemaId,o=i.activityId,r=i.groupId,s=i.dealId,c=i.movieId,d=void 0===c?"":c,u=i.movieName,l=void 0===u?"":u,p=i.helpUserRelationMaterialId,h=i.needAck,m=i.limitType,f=i.limitContent,y=i.spike,v=i.dimType,g=i.dimTypeDesc,I=t.data,b=I.amount,C=I.goods,I.cinemaInfoList,T=I.pricePackage.allNeedPay,w=I.promotionInfo,P=I.isOnlineMovie,_=I.isOnlineMovieGroup,D=I.isPackage,x=I.isCloudCinema,S=I.selectedBalanceCardList,M=I.balanceCardVO,k=w.discountCardPriceInfo,L=w.activityPriceInfo,O=void 0===L?{}:L,B=w.priceCells,E=B[0].chosenVoucher,q=_?{activity_id:o,type:r?2:1,group_id:r}:{},R=a.openPlatform.get(),A=M.balanceCardList.find((function(e){return e.selected}))||{},e.next=9,a.deviceInfoByQQ(t.riskParamEv).catch((function(e){return t.reportError(e)}));case 9:return U=e.sent,V={userPhone:a.$user.mobile,dealList:JSON.stringify([{dealId:C.dealId,quantity:b,promotionId:t.data.promotionInfo&&O.activityId||0}]),cinemaId:n,payMoney:T,openid:a.$user.openId,channelId:a.channelId,clientType:"wechat_small_program",ci:a.$location.city?a.$location.city.id:1,wxAppId:a.appId,deviceInfoByQQ:U,useDiscountCard:k.withDiscountCard,goodsVouchers:JSON.stringify(E),bizInfo:JSON.stringify(q),memberType:t.options.vipDealType?t.options.vipDealType:0,spike:1===Number(y)?1:0,dealBalanceCardMoney:A.preMoney||0,accountType:S.length>0?S[0].accountType:0},R&&R.extChannelId&&(V.merCode=R.extChannelId,R.extUserId&&(V.merUserId=R.extUserId)),d&&(V.movieId=d),l&&(V.movieName=l),x&&(V.needAck=h,V.helpUserRelationMaterialId=p,V.bizInfo=JSON.stringify({source:"wxapp",limitType:m,limitContent:f,dimType:v||0})),e.abrupt("return",a.request().post("/trade/submitSellOrder.json").header("token",a.$user.token).header("content-type","application/x-www-form-urlencoded").query({userid:a.$user.userId,client:"iphone",uuid:a.$uuidV2||a.$user.openId}).send(V).host("api").ta().end().then((function(e){if(e.body.success){var i=e.body.data,a=i.priceChangeTips,o=i.url,r=i.disOrderId,c=i.payCode,u=i.fallBackStatus,l=i.payType,p=i.priceChangeTitle,h=e.body.data.bizData?JSON.parse(e.body.data.bizData):{};if(503!==u){if(P&&(t.stats("order","b_movie_frpvs0i6_bo_2012122700000001",{movie_id:t.options.movieId,order_id:r}),t.stats("b_movie_8y4y5iqn_mc",{movie_id:t.options.movieId})),_?t.stats("b_c6m69om6",{movie_id:t.options.movieId}):P?t.stats("b_ijk2w8ub","","c_ze3ifqnf"):D?t.stats("b_uksxbnn4",{movie_id:t.options.movieId}):(t.stats("order","b_eizxwi6g",{orderId:r,index:t.options.index}),t.stats("order","b_65oqlobe",{deal_id:s,cinemaid:n,order_id:r})),x&&t.stats("order","b_movie_smv0meu3_bo",{movie_id:d,order_id:r,type:g},"c_movie_3iz5yi5f"),!a||!c||1!==c){if(c)return t.paySuccess(r,h.group_id);if("wxpap"===l){var m=t.paySuccess.bind(t,r,h.group_id),f=t.requestPay.bind(t,JSON.parse(o).url,r,a,h.group_id,p);return t._papay.handlePapay.call(t,o,m,f)}return t.requestPay(o,r,a,h.group_id,p)}wx.showModal({title:p,content:a,showCancel:!1,confirmText:"我知道了",success:function(e){if(e.confirm)return t.paySuccess(r,h.group_id)}})}else wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1})}else{var y=e.body,v=y.errCode,I=y.errMsg;v&&1e4===v?wx.showModal({content:I,showCancel:!1,confirmText:"知道了",success:function(){t.fetchCalPrice()}}):t.toast(e.body.errMsg||"服务器异常，请稍后再试")}})).catch((function(e){t.fetchCalPrice(),t.handleError(e),t.reportError(e)})));case 16:case"end":return e.stop()}}),e,t)})))()},paySuccess:function(t){var i=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return e(regeneratorRuntime.mark((function e(){var n,o,r,s,c,d,u,l,p,h,m,f,y,v;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=i.data,o=n.isOnlineMovie,r=n.isOnlineMovieGroup,s=n.isPackage,c=n.isCloudCinema,d=i.options,u=d.movieId,l=d.cloudCinemaType,p="./order-result?disOrderId="+t,"tenVideo"===i.options.videoSource&&(p+="&videoSource=tenVideo"),i.options.preSell&&(p+="&preSell="+i.options.preSell),s&&(p+="&isPackage=1"),o&&(p+="&movieId="+u),r&&a&&(p+="&groupId="+a),r&&i.options.groupId&&(p+="&groupId="+i.options.groupId),r&&i.options.groupId&&(p+="&isOnlineMovie=1"),c&&(p=2===Number(l)?"/pages/xuanfa/spring-festival/order-share?orderId="+t+"&from=buy":"/pages/xuanfa/cloud-cinema/order-share?orderId="+t+"&from=buy"),h="BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8",m="gt2KxAhPv7tFD0jl8JsnYW9AOLv67c2Scn0dXx-qL3o",!r){e.next=22;break}return i.options.activity_id,f={tplIds:["V4im14fvLLci4RHsiNEhbGcAIeCsB7_fL7axIgyKL9c"],biz:i.SM_BIZ_ENUM.PURCHASE,scene:u},i.options.preSell&&f.tplIds.push(m),i.options.isGroupAct&&f.tplIds.push(h),e.next=20,i.notifyPaySuccess(f);case 20:e.next=32;break;case 22:if("tenVideo"!==i.options.videoSource){e.next=29;break}return y={tplIds:[h],biz:i.SM_BIZ_ENUM.OTHER,scene:u},i.options.preSell&&y.tplIds.push(m),e.next=27,i.notifyPaySuccess(y);case 27:e.next=32;break;case 29:return v={tplIds:["DUk2L9JkSA5g_1a3tRLWeGUc8VkgSi9rY1o5l-bwIB0"],biz:i.SM_BIZ_ENUM.ORDER,scene:"f527fec2fc1ef425ff971206a7fdf23a"},e.next=32,i.notifyPaySuccess(v);case 32:wx.redirectTo({url:p});case 33:case"end":return e.stop()}}),e,i)})))()},payFail:function(e,t){this.data.isCloudCinema&&(e.errMsg&&-1!==e.errMsg.indexOf("cancel")?a.goto(-1):a.goto("/pages/xuanfa/cloud-cinema/pay-fail?orderId="+t))},requestPay:function(e,t,a){var n=this,o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",r=arguments[4];if(e)return this.unPayStatus=!0,this.isSnack()&&(this.isGenerateOrder=!0),new Promise((function(s,c){var d=i({},JSON.parse(e),{success:function(e){n.paySuccess(t,o)},fail:function(e){n.payFail(e,t)},complete:function(e){function i(){wx.hideToast(),s(e)}e.errMsg&&-1!==e.errMsg.indexOf("cancel")?n.isSnack()?wx.redirectTo({url:"./order-detail?disOrderId="+t}):(wx.showToast({title:"订单取消中",icon:"loading",duration:1e4}),n.cancelOrder(t).then((function(e){var t=e.body,a=t.data;t.success?setTimeout(i,a.sleepMsec||100):(i(),wx.showModal({content:"支付失败，可前往订单中心继续支付",showCancel:!1,confirmText:"知道了"})),n.unPayStatus=!1})).catch((function(e){i(),n.handleError(e),n.reportError(e)}))):s(e)}});a?wx.showModal({title:r,content:a,showCancel:!0,confirmText:"继续支付",cancelText:"取消订单",success:function(e){e.confirm?wx.requestPayment(d):e.cancel&&n.cancelOrder(t).then((function(e){return wx.navigateBack({delta:1})})).catch((function(e){wx.navigateBack({delta:1}),n.reportError(e)}))}}):wx.requestPayment(d)}))},notifyPaySuccess:function(t){var i=this;return e(regeneratorRuntime.mark((function e(){var a,n,o,r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.tplIds,n=t.biz,o=t.scene,e.next=3,i.requestSubscribeMessage({tpls:a,biz:n,scene:o,isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e}));case 3:return r=e.sent,e.abrupt("return",r);case 5:case"end":return e.stop()}}),e,i)})))()},onTapVoucherItem:function(e){var t=e.currentTarget.dataset,i=t.code,a=t.selected,n=t.index,o=t.value,r=this.data.promotionInfo.priceCells[0],s=r.chosenVoucher,c=r.availableList.filter((function(e){return e.code===i}))[0];if(a)this.selectedVoucherList=s.filter((function(e){return e.code!==i}));else{if(!c.showUseful)return void(c.unUsefulReason&&this.toast(c.unUsefulReason));if(c){var d=c.code,u=c.source;this.selectedVoucherList=[].concat(function(e){if(Array.isArray(e)){for(var t=0,i=Array(e.length);t<e.length;t++)i[t]=e[t];return i}return Array.from(e)}(s),[{code:d,source:u}])}}this.fetchCalPrice(!1,!0,!0),this.stats("b_movie_z0kgibrx_mc",{status:c.showUseful,index:n,custom:{click_type:a?1:0,couponId:i,amount:o}})},bindCouponTap:function(e){this.onTapVoucherItem(e)},showCouponRules:function(e){var t=this,i=e.currentTarget.dataset.index,a=this.data.voucherList;a[i].showRules=!a[i].showRules,this.setData({voucherList:a},(function(){t.startCountDown()})),this.stats("b_movie_0khqs34n_mc",{custom:{click_type:a[i].showRules?"展开":"关闭"}})},showSnackDiscountModal:function(){var e=this.options,t=e.dealId,i=e.cinemaId,a=e.movieId;this.snackDiscountModal.show();var n="b_17kx94tm",o={deal_id:t,cinemaid:i};this.data.isOnlineMovie&&(n="b_movie_57r18ly5_mc",o={movie_id:a}),this.stats(n,o),this.viewReport()},hideSnackDiscountModal:function(){this.snackDiscountModal.hide()},showDealDetailModal:function(){this.dealDetailModal.show()},hideDealDetailModal:function(){this.dealDetailModal.hide()},updateActionStatus:function(){var e=this.data,t=e.goods,i=e.amount;this.setData({subtractDisabled:i<=1,addDisabled:i>=Math.min(t.maxNumberPerOrder,t.maxNumberPerMobile,t.maxNumberPerUser)})},message:function(e,t){var i=this;this.messageModalHandler=function(){i.setData({message:"",isShowMessageModal:!1}),t&&t()},this.setData({message:e,isShowMessageModal:!0})},cancelOrder:function(e){var t=a.$user,i=t.userId,n=t.token;return a.request().get("/ordercenter/release.json").header({}).query({orderId:e,userId:i,token:n}).host("api").ta().end()},formSubmit:function(e){a.collectFormId(e.detail.formId)},isSnack:function(){return 11===this.data.goods.category},doNothing:function(){},getEndTime:function(e){if(e.endTimeInfo){var t=e.endTimeInfo,a=t.endTimeDesc;if(3===t.endTimeType){var n=1e3*e.endTime-Date.now();if(n<864e5&&n>432e5)a="今天到期";else if(n<432e5&&n>36e5){a=this.getEndTimeStr(n,!0).str}else if(n<36e5&&n>0){a=this.getEndTimeStr(n).str}else{a=this.getEndTimeStr(n).str}}return i({},e,{endTimeInfo:i({},t,{endTimeStr:a})})}return e},getEndTimeStr:function(e,t){var i=Math.floor(e/60/60/1e3),a=Math.floor(e/60/1e3%60),n=Math.floor(e/1e3%60);return{isMinuteCountDown:i>0&&a>0,end:0===i&&0===a&&0===n,str:t?i+"小时"+a+"分钟后过期":a+"分钟"+n+"秒后过期",hour:i,minute:a,second:n}},startCountDown:function(){this.clearCountDown();var e=this.data.voucherList;if(e&&e.length>0)for(var t=0;t<e.length;++t){if(3===e[t].endTimeInfo.endTimeType){var i=1e3*e[t].endTime-Date.now();if(i<0)break;i<432e5&&i>36e5?this.countDown(t,i,6e4,!0):i<36e5&&this.countDown(t,i,1e3)}}},countDown:function(e,t,i,a){var n=this,o=e,r=t,s=0,c=Date.now(),d=this.data.voucherList,u=this.getEndTimeStr(r,a),l=u.minute,p=u.second,h=i;a&&(h=l>0?i+1e3*p:1e3*p,r-=1e3*p),d[o].timer=setTimeout((function e(){s++;var t=Date.now(),u=i-(t-(c+s*i)),l=n.getEndTimeStr(r,a),p=l.isMinuteCountDown,h=l.str,m=l.end;if(a&&!p)return clearInterval(d[o].timer),r-=1e3,void(d[o].timer=n.countDown(o,r,1e3));d[o].endTimeInfo.endTimeStr=h,n.setData({voucherList:d}),m||(d[o].timer=setTimeout(e,u)),r-=i}),h),d[o].showRules=d[o].showRules||!1},clearCountDown:function(){var e=this.data.voucherList;e&&e.length>0&&(e.forEach((function(e){e.timer&&(clearInterval(e.timer),e.timer=null)})),this.setData({voucherList:e}))},showBalanceCardModal:function(){(this.data.balanceCardVO||{}).needToBindBalanceCard?this.onTapBalanceCard():this.balanceCard.show()},hideBalanceCardModal:function(){this.balanceCard.hide()},onTapBalanceCard:function(){var e=c.host.canary+"/balancecard/bind";a.goto(e)},onTapMaoyanBalanceCardItem:function(e){var t=this,i=e.currentTarget.dataset.index,a=this.data.balanceCardVO.balanceCardList[i],n=a.accountType,o=a.available,r=a.unUsefulReason,s=a.selected;if(o){var c=s?[]:[{accountType:n}];this.setData({selectedBalanceCardList:c},(function(){t.fetchCalPrice(!1,!0,!0,!1).catch((function(e){t.handleError(e),t.reportError(e)})).then((function(){t.loading(!1)}))}))}else this.toast(r)}};a.MoviePage(u)}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/buy.js'});require("pages/goods/buy.js");$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'order-detail-container'],[[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payStatus']]],[1,' has-btn'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payStatus']],[1,0]],[[7],[3,'remainPayTime']]],[[2,'!=='],[[7],[3,'remainPayTime']],[1,'00:00']]])
Z([[7],[3,'order']])
Z([[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'deal']],[3,'categoryId']],[1,11]])
Z([[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'fixStatus']],[1,1]])
Z([[6],[[6],[[7],[3,'order']],[3,'coupons']],[3,'length']])
Z([[6],[[7],[3,'order']],[3,'coupons']])
Z([[2,'=='],[[7],[3,'index']],[1,0]])
Z([[7],[3,'isFastMeal']])
Z([a,[3,'panel-content hide-bottom-border '],[[2,'?:'],[[2,'!='],[[6],[[7],[3,'item']],[3,'status']],[1,0]],[1,'gray-filter'],[1,'']]])
Z(z[8])
Z([3,'fastmeal-code-container'])
Z([[7],[3,'showCouponCode']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showQrcode']]],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'refundStatus']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'refundStatus']],[1,1]]]])
Z(z[7])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'showQrcode']])
Z([[8],'cinema',[[6],[[6],[[7],[3,'order']],[3,'cinemas']],[1,0]]])
Z([3,'cinema-panel'])
Z([[10],[[7],[3,'order']]])
Z([3,'pack-panel'])
Z([3,'panel order-info-panel'])
Z([3,'panel-content'])
Z([[6],[[6],[[7],[3,'order']],[3,'order']],[3,'couponDiscountMoney']])
Z([[6],[[6],[[7],[3,'order']],[3,'order']],[3,'balanceCardMoney']])
Z([[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payTime']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'refundTag',[[6],[[7],[3,'order']],[3,'tags']]],[[8],'order',[[6],[[7],[3,'order']],[3,'order']]]],[[8],'refundProgressMap',[[7],[3,'refundProgressMap']]]],[[8],'tips',[[6],[[7],[3,'order']],[3,'tips']]]],[[8],'promptExtendInfo',[[6],[[7],[3,'order']],[3,'promptExtendInfoVO']]]],[[8],'unUsed',[[7],[3,'unUsed']]]])
Z([3,'refund-tags'])
Z([[9],[[9],[[8],'promptInfo',[[6],[[7],[3,'order']],[3,'promptInfo']]],[[8],'promptExtendInfo',[[6],[[7],[3,'order']],[3,'promptExtendInfoVO']]]],[[8],'coupons',[[6],[[7],[3,'order']],[3,'coupons']]]])
Z([3,'notice-panel'])
Z([[2,'!'],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payStatus']]])
Z([[10],[[7],[3,'papayModal']]])
Z([3,'papay-modal'])
Z([3,'applyCancelCancelHandler'])
Z([3,'applyCancelSureHandler'])
Z([3,'我再想想'])
Z([3,'modal-tag'])
Z([3,'坚持取消'])
Z([[2,'!'],[[7],[3,'isShowMessageModal']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./pages/goods/order-detail.wxml','_pack.wxml','_notice.wxml','_cinema.wxml','_refund-tags.wxml','../../tpl/papay-modal.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
var xUD=e_[x[0]].i
var oVD=e_[x[0]].j
_ai(xUD,x[1],e_,x[0],1,1)
_ai(xUD,x[2],e_,x[0],1,27)
_ai(xUD,x[3],e_,x[0],1,55)
_ai(xUD,x[4],e_,x[0],1,83)
_ai(xUD,x[5],e_,x[0],1,116)
var cXD=_mz(z,'scroll-view',['scrollY',-1,'class',0],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,1,e,s,gg)){hYD.wxVkey=1
}
var oZD=_v()
_(cXD,oZD)
if(_oz(z,2,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
var o2D=_v()
_(c1D,o2D)
if(_oz(z,3,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,4,e,s,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(c1D,a4D)
if(_oz(z,5,e,s,gg)){a4D.wxVkey=1
var t5D=_v()
_(a4D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_n('view')
var cBE=_v()
_(fAE,cBE)
if(_oz(z,7,o8D,b7D,gg)){cBE.wxVkey=1
var hCE=_v()
_(cBE,hCE)
if(_oz(z,8,o8D,b7D,gg)){hCE.wxVkey=1
}
hCE.wxXCkey=1
}
var oDE=_n('view')
_rz(z,oDE,'class',9,o8D,b7D,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,10,o8D,b7D,gg)){cEE.wxVkey=1
var lGE=_n('view')
_rz(z,lGE,'class',11,o8D,b7D,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,12,o8D,b7D,gg)){aHE.wxVkey=1
var tIE=_v()
_(aHE,tIE)
if(_oz(z,13,o8D,b7D,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
}
else if(_oz(z,14,o8D,b7D,gg)){aHE.wxVkey=2
}
aHE.wxXCkey=1
_(cEE,lGE)
}
else{cEE.wxVkey=2
var eJE=_v()
_(cEE,eJE)
if(_oz(z,15,o8D,b7D,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,16,o8D,b7D,gg)){oFE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
_(fAE,oDE)
cBE.wxXCkey=1
_(x9D,fAE)
return x9D
}
t5D.wxXCkey=2
_2z(z,6,e6D,e,s,gg,t5D,'item','index','')
}
var bKE=_v()
_(c1D,bKE)
var oLE=_oz(z,18,e,s,gg)
var xME=_gd(x[0],oLE,e_,d_)
if(xME){
var oNE=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
bKE.wxXCkey=3
xME(oNE,oNE,bKE,gg)
gg.f=cur_globalf
}
else _w(oLE,x[0],1,3881)
var fOE=_v()
_(c1D,fOE)
var cPE=_oz(z,20,e,s,gg)
var hQE=_gd(x[0],cPE,e_,d_)
if(hQE){
var oRE=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
fOE.wxXCkey=3
hQE(oRE,oRE,fOE,gg)
gg.f=cur_globalf
}
else _w(cPE,x[0],1,3946)
var cSE=_n('view')
_rz(z,cSE,'class',21,e,s,gg)
var oTE=_n('view')
_rz(z,oTE,'class',22,e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,23,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,24,e,s,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(oTE,tWE)
if(_oz(z,25,e,s,gg)){tWE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
tWE.wxXCkey=1
_(cSE,oTE)
var eXE=_v()
_(cSE,eXE)
var bYE=_oz(z,27,e,s,gg)
var oZE=_gd(x[0],bYE,e_,d_)
if(oZE){
var x1E=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
eXE.wxXCkey=3
oZE(x1E,x1E,eXE,gg)
gg.f=cur_globalf
}
else _w(bYE,x[0],1,4608)
_(c1D,cSE)
var o2E=_v()
_(c1D,o2E)
var f3E=_oz(z,29,e,s,gg)
var c4E=_gd(x[0],f3E,e_,d_)
if(c4E){
var h5E=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
o2E.wxXCkey=3
c4E(h5E,h5E,o2E,gg)
gg.f=cur_globalf
}
else _w(f3E,x[0],1,4819)
o2D.wxXCkey=1
l3D.wxXCkey=1
a4D.wxXCkey=1
_(oZD,c1D)
}
hYD.wxXCkey=1
oZD.wxXCkey=1
_(r,cXD)
var fWD=_v()
_(r,fWD)
if(_oz(z,30,e,s,gg)){fWD.wxVkey=1
}
var o6E=_v()
_(r,o6E)
var c7E=_oz(z,32,e,s,gg)
var o8E=_gd(x[0],c7E,e_,d_)
if(o8E){
var l9E=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
o6E.wxXCkey=3
o8E(l9E,l9E,o6E,gg)
gg.f=cur_globalf
}
else _w(c7E,x[0],1,5157)
var a0E=_mz(z,'modal',['bindcancel',33,'bindconfirm',1,'cancelText',2,'class',3,'confirmText',4,'hidden',5],[],e,s,gg)
_(r,a0E)
_ic(x[6],e_,x[0],e,s,r,gg);
fWD.wxXCkey=1
xUD.pop()
xUD.pop()
xUD.pop()
xUD.pop()
xUD.pop()
oVD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5]],ic:[x[6]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/order-detail.wxml'] = [$gwx13_XC_1, './pages/goods/order-detail.wxml'];else __wxAppCode__['pages/goods/order-detail.wxml'] = $gwx13_XC_1( './pages/goods/order-detail.wxml' );
	;__wxRoute = "pages/goods/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/order-detail.js";define("pages/goods/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},a=getApp(),r=require("../../tpl/papay-modal"),t=require("../../scripts/utils"),n={movie_id:"",poi_id:"",order_id:"",cinemaid:"",user_id:""};a.MoviePage({val_cid:"c_mini_goods_order_detail",val_val:n,data:{order:null,refundProgressMap:{0:"不许退款",1:"申请退款",2:"退款中",3:"退款详情"},FAST_MEAL_STATUS_MAP:{0:"invalid",1:"generate-coupon",2:"meal-preparation",3:"waiting",4:"finish",5:"expired"},isShowMessageModal:!1,remainPayTime:0,refundClickBid:"b_movie_6l972pev_mc"},onLoad:function(e){var a=this;return function(e){return function(){var a=e.apply(this,arguments);return new Promise((function(e,r){return function t(n,i){try{var o=a[n](i),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){t("next",e)}),(function(e){t("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function r(){return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a.options=e,a.setData(e),e.disOrderId&&a.loadCache(e.disOrderId),r.next=5,require.async("../../pages/order/scripts/papay").catch((function(e){a.reportError(e)}));case 5:a._papay=r.sent;case 6:case"end":return r.stop()}}),r,a)})))()},onShow:function(){var e=this;a.checkLogin((function(){e.onPullDownRefresh()}),(function(){a.goto(-1)}))},onPullDownRefresh:function(){var e=this;this.fetchDetail().then(wx.stopPullDownRefresh,wx.stopPullDownRefresh).then((function(){e.data.isFastMeal&&e.stats("view","b_ib8jf9hp")}))},onUnload:function(){this.papayModal&&this.papayModal.off("payConfirm"),this.remainPayTimer&&(clearTimeout(this.remainPayTimer),this.remainPayTimer=null)},loadCache:function(e){var r=this,t=a.get("order_details");if(t[e]){var i=t[e],o=i.order;this.setData(i,(function(){1==+o.order.refundStatus&&r.stats("view","b_movie_spniha27_mv",{order_id:e,order_st:o.order?o.order.fixStatus:""})}));var s=o.cinemas.length?o.cinemas[0]:{};n.poi_id=s.poiId||"",n.cinemaid=s.cinemaId||"",n.order_id=e,n.user_id=a.$user.userId}},updateCacheObjKey:function(e,r,t){var n=a.get(e)||{};-1!==(a.get("orderIds")||[]).indexOf(r.toString())&&(n[r]=t,a.set(e,n))},fetchDetail:function(){var e=this,r=a.request().get("/goods/trade/order/"+this.options.disOrderId+".json").query({channelId:a.channelId}).header({token:a.$user.token}).host("api").ta().end().then((function(r){if(r.body&&r.body.success){var t=r.body.data;t.deal.imageUrl=t.deal.imageUrl.replace(/(w.h\/)/,""),t.coupons.forEach((function(e){e.codeChunk=a.code(e.code)}));var n=t.coupons&&-1!==t.coupons.findIndex((function(e){return 0===e.status})),i=["使用人数","预约提醒"];t.terms.length&&(t.terms=t.terms.filter((function(e){return!i.includes(e.title)})));var o=r.header.Date?Date.now()-new Date(r.header.Date).getTime():0;t.order.remainPayTime=t.order.remainPayTime?new Date(t.order.remainPayTime.replace(/-/g,"/")).getTime()+o:"";var s=t.order&&!!t.order.fastMeal&&null!=t.order.fastMeal.status,d={order:t,isFastMeal:s,fastMeal:t.order.fastMeal||{},showCouponCode:s&&![1,2,3,4].includes(+t.order.fastMeal.status),unUsed:n};if(e.setData(d),e.updateCacheObjKey("order_details",t.disOrderId,d),t.order.payStatus||(e.queryPapay(),e.getRemainPayTime()),s){var c=+t.order.fastMeal.nextTick;"number"==typeof c&&c>0&&setTimeout((function(){e.fetchDetail()}),1e3*c)}return t}})).catch((function(a){e.data.order?e.handleError(a):e.handleError(a,"page"),e.reportError(a)}));return r.then((function(a){e.fetchCinema(a.cinemas[0].cinemaId)})),r},queryPapay:function(){var e=this,a=3;!function t(){e._papay.queryPapay().then((function(n){var i=n.data,o=n.errMsg;if(clearTimeout(e.timeout),o)return e.toast(o);"wxpap"===i.payType&&--a>0&&(e.timeout=setTimeout(t,2e3)),e.setData({haveAppliedPapay:"SUCCESS"===i.result}),"SUCCESS"===i.result&&(e.papayModal=new r,e.papayModal.on("payConfirm",e.submitPay))})).catch((function(a){e.handleError(a),e.reportError(a)}))}()},fetchPayInfo:function(){var e=this.options.disOrderId;return a.request().post("/goods/trade/order/"+e+"/wx/pay/request.json").header("token",a.$user.token).query({uuid:a.$uuidV2}).send({userid:a.$user.userId,channelId:a.channelId,clientType:4,ci:a.$location.city?a.$location.city.id:1,openid:a.$user.openId,wxAppId:a.appId,disOrderId:e,lat:a.$location.latitude,lng:a.$location.longitude}).host("api").ta().end()},fetchCinema:function(e){var r=this;a.request().get("/mmcs/cinema/v0/cinema.json").query({cinemaId:e,channelId:a.channelId}).header({token:a.$user.token}).host("api").ta().end().then((function(e){if(200===e.statusCode&&e.body.success){var a=e.body.data;r.cinemaLocation={latitude:a.lat,longitude:a.lng,address:a.addr,name:a.nm}}}))},onTapPay:function(){this.hasTap||(this.hasTap=!0,this.data.haveAppliedPapay?this.showPapayModal():this.submitPay())},submitPay:function(){var e=this;this.fetchPayInfo().then((function(a){if(a.body.error)throw new Error(a.body.error.message);var r=a.body.data,t=r.url,n=r.disOrderId,i=r.fallbackStatus;if("wxpap"===r.payType){var o=e.paySuccess.bind(e,n),s=e.requestPay.bind(e,JSON.parse(t).url,n);return e._papay.handlePapay.call(e,t,o,s)}return t?e.requestPay(t,n):503===i?wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1}):void 0})).catch((function(a){e.handleError.call(e,a),e.reportError(a)})).finally((function(){e.hasTap=!1}))},requestPay:function(r,t){var n=this;return a.wx2promiseify(wx.requestPayment,e({},JSON.parse(r))).then((function(){n.paySuccess(t)}))},paySuccess:function(e){wx.redirectTo({url:"./order-result?disOrderId="+e})},onTapMap:function(){if(this.cinemaLocation){var e=this.data.order;wx.openLocation(this.cinemaLocation),this.stats("b_movie_pn95xg9g_mc",{cinemaid:e.cinemas?e.cinemas[0].cinemaId:"",order_id:e.disOrderId})}},onPreviewImage:function(e){var a=e.currentTarget.dataset.img;a&&wx.previewImage({current:a,urls:[a]})},applyRefund:function(){var e=this.data,r=e.order,t=e.source,n=r.order.disOrderId,i=r.coupons[0].code,o={url:"/pages/goods/refund/apply?orderId="+n};r.order.refundStatus>1&&(o={url:"/pages/goods/refund/detail?orderId="+n+"&code="+i}),"orderlist"==t&&(o.url+="&source="+t),1==+r.order.refundStatus&&this.stats("b_movie_spniha27_mc",{order_id:n,order_st:r.order?r.order.fixStatus:""}),a.goto(o.url)},applyCancelSureHandler:function(){var e=this,r=a.$user,t=r.userId,n=r.token,i=this.data.order.order.disOrderId;return a.request().get("/ordercenter/release.json").query({orderId:i,userId:t,token:n}).host("api").ta().end().then((function(a){a.body.success?wx.navigateBack({delta:1}):e.toast("取消订单失败"),e.setData({isShowMessageModal:!1})}))},applyCancelCancelHandler:function(){var e=this;this.setData({isShowMessageModal:!1},(function(){var a=e.data.order;e.stats("b_movie_vtm2hwoz_mc",{order_id:a.disOrderId,order_st:a.order?a.order.fixStatus:""})}))},applyCancelButtonHandler:function(){var e=this;this.setData({isShowMessageModal:!0},(function(){e.stats("view","b_movie_hjtcniyc_mv")}))},copyCode:function(e){var a=e.currentTarget.dataset.code;wx.setClipboardData({data:a,success:function(e){wx.getClipboardData({success:function(e){e.data}})}})},getRemainPayTime:function(){var e=new Date(this.data.order.order.remainPayTime).getTime()-(new Date).getTime();e>0?(this.setData({remainPayTime:t.formatDate(new Date(e),"mm:ss")}),this.setRemainPayTimer()):wx.showModal({content:"支付超时，该订单已失效，请重新购买",showCancel:!1,confirmText:"知道了",confirmColor:"#EA4144",success:function(){wx.navigateBack()}})},setRemainPayTimer:function(){var e=this;this.remainPayTimer&&(clearTimeout(this.remainPayTimer),this.remainPayTimer=null),this.remainPayTimer=setTimeout((function(){var a=new Date(e.data.order.order.remainPayTime).getTime()-(new Date).getTime();a>0?(e.setData({remainPayTime:t.formatDate(new Date(a),"mm:ss")}),e.setRemainPayTimer()):(clearTimeout(e.remainPayTimer),e.remainPayTimer=null,wx.showModal({content:"支付超时，该订单已失效，请重新购买",showCancel:!1,confirmText:"知道了",confirmColor:"#EA4144",success:function(){wx.navigateBack()}}))}),500)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/order-detail.js'});require("pages/goods/order-detail.js");$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'title']],[[2,'!'],[[7],[3,'isOnlineMovie']]]])
Z([[7],[3,'isOnlineMovie']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./pages/goods/order-result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
var eBF=e_[x[0]].j
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(r,oDF)
if(_oz(z,1,e,s,gg)){oDF.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
bCF.wxXCkey=1
oDF.wxXCkey=1
eBF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/order-result.wxml'] = [$gwx13_XC_2, './pages/goods/order-result.wxml'];else __wxAppCode__['pages/goods/order-result.wxml'] = $gwx13_XC_2( './pages/goods/order-result.wxml' );
	;__wxRoute = "pages/goods/order-result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/order-result.js";define("pages/goods/order-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},n=t(require("../../scripts/utils")),o=t(require("../../scripts/config")),i=getApp(),s={0:{iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},1:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"},2:{iconType:"info",btnText:"重新购买",btnHandler:"back"},3:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"}},a={1:{title:"支付中",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},2:{title:"支付成功",iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"},3:{title:"支付失败",iconType:"info",btnText:"重新购买",btnHandler:"back"},4:{title:"已退款",iconType:"info",btnText:"确定",btnHandler:"goToMoviePage"},5:{title:"处理中",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},6:{title:"退款中",iconType:"info",btnText:"确定",btnHandler:"goToMoviePage"}},r={4:{title:"拼团失败",iconType:"info",desc:"您来晚一步,该团已被别人拼走。支付金额会原路返回您的支付账户，预计24小时内到账",btnText:"确定",btnHandler:"goToMoviePage"},6:{title:"拼团失败",iconType:"info",desc:"您来晚一步,该团已被别人拼走。支付金额会原路返回您的支付账户，预计24小时内到账",btnText:"确定",btnHandler:"goToMoviePage"}},d={order_id:""};i.MoviePage({val_cid:"c_movie_c07htsmh",val_val:d,data:{isOnlineMovie:!1},onLoad:function(t){this.options=t,d.order_id=t.disOrderId||"",this.fetchResult()},onPullDownRefresh:function(){this.fetchResult().then(wx.stopPullDownRefresh,wx.stopPullDownRefresh)},fetchResult:function(t){var d=this;this.btnHandlerStats(t);var c=this.options,u=c.disOrderId,l=c.movieId,p=c.groupId,h=c.isPackage,f=c.isOnlineMovie,b="./order-detail?disOrderId="+u,g="/hostproxy/goods/trade/order/"+this.options.disOrderId+"/pay/result.json",v={token:i.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"};return h&&(b="/pages/vod/invite/index?orderId="+u),p?(b="/pages/vod/group-help/index?group_id="+p+"&movie_id="+l,this.options.preSell&&(b+="&preSell="+this.options.preSell),g=o.default.host.purchase+"/order/payResult",v={token:i.$user.token},this.setData({movieId:l})):l&&(b="tenVideo"===this.options.videoSource?"https://m.maoyan.com/chooseAccount?movieId="+l+"&stateCode=paySuccess&from=wxapp&token="+n.default.safeGet(i,"$user.token",""):"/pages/vod/detail/index?movieId="+l),i.request().config("barLoading",!0).get(g).header(v).query({order_id:u}).end().then((function(t){if(t.body&&p){var n=t.body.data;1!=+f||4!==n.pay_status&&6!==n.pay_status?d.setData(e({},n,a[n.pay_status])):d.setData(e({isOnlineMovie:!0},n,r[n.pay_status])),2===n.pay_status&&setTimeout((function(){i.goto(b,!0)}),800)}else if(t.body&&t.body.success){var o=t.body.data;return h&&3===o.status?d.fetchPackageResult():(d.setData(e({},o,s[o.status])),3===o.status&&setTimeout((function(){i.goto(b,!0)}),800)),o}}))},back:function(t){this.btnHandlerStats(t),wx.navigateBack()},goToMoviePage:function(t){this.btnHandlerStats(t);var e=this.data.movieId;e&&setTimeout((function(){wx.redirectTo({url:"/pages/vod/detail/index?movieId="+e})}),800)},fetchPackageResult:function(){var t=this,e=this.options.disOrderId,n="/pages/vod/invite/index?orderId="+e,o=i.$location;return this.loading(!0),i.request().get("/market/share/bonus/order/detail.json").header({token:i.$user.token}).query({orderId:e,channelId:i.channelId,nickName:i.$user.wxUserInfo.userInfo.nickName,avatarUrl:i.$user.wxUserInfo.userInfo.avatarUrl,ci:o.city?o.city.id:1}).host("api").ta().end((function(e,o){var i=o.body;t.loading(!1),i.success?i.data.needReload?t.setData({title:"红包生成中...",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchPackageResult"}):i.data.bonusId&&(t.setData({title:"支付成功",iconType:"success",btnText:"刷新结果",btnHandler:"fetchPackageResult"}),setTimeout((function(){wx.redirectTo({url:n})}),800)):t.toast(i.errMsg)})).catch((function(){t.toast("网络错误，请重试")}))},btnHandlerStats:function(t){t&&t.currentTarget&&this.stats("b_movie_jw0qc0se_mc",{order_id:this.options.disOrderId,status:this.data.status||""})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/order-result.js'});require("pages/goods/order-result.js");$gwx13_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_3 || [];
function gz$gwx13_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[8],'btnHandler',[[7],[3,'btnHandler']]],[[8],'iconType',[[7],[3,'iconType']]]],[[8],'title',[[7],[3,'title']]]],[[8],'desc',[[7],[3,'desc']]]],[[8],'btnText',[[7],[3,'btnText']]]],[[8],'descIsArray',[[7],[3,'descIsArray']]]])
Z([3,'pay-result-default'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_3=true;
var x=['./pages/goods/pay-result/virtual-goods.wxml','../../../tpl/goods/pay-result-default.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_3_1()
var oFF=e_[x[0]].i
var fGF=e_[x[0]].j
_ai(oFF,x[1],e_,x[0],1,1)
var cHF=_v()
_(r,cHF)
var hIF=_oz(z,1,e,s,gg)
var oJF=_gd(x[0],hIF,e_,d_)
if(oJF){
var cKF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cHF.wxXCkey=3
oJF(cKF,cKF,cHF,gg)
gg.f=cur_globalf
}
else _w(hIF,x[0],1,71)
_ic(x[2],e_,x[0],e,s,r,gg);
oFF.pop()
fGF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/pay-result/virtual-goods.wxml'] = [$gwx13_XC_3, './pages/goods/pay-result/virtual-goods.wxml'];else __wxAppCode__['pages/goods/pay-result/virtual-goods.wxml'] = $gwx13_XC_3( './pages/goods/pay-result/virtual-goods.wxml' );
	;__wxRoute = "pages/goods/pay-result/virtual-goods";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/pay-result/virtual-goods.js";define("pages/goods/pay-result/virtual-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var o in s)Object.prototype.hasOwnProperty.call(s,o)&&(e[o]=s[o])}return e},t=getApp(),s=require("../scripts/goods-pay-result/framework/index"),o=require("../scripts/goods-pay-result/config/default-config"),r=e({},o.statusMap),a=e({app:t},s,{onLoad:function(e){this.options=e,a.val_cid="c_movie_xrp369mo",a.val_lab={pagesource:""+e.pagesource},this.fetchHook()},fetchHook:function(){var s=this,o=this.options.disOrderId,a={token:t.$user.token};return t.request().config("barLoading",!0).get("/goods/trade/order/"+o+"/pay/result.json").header(a).query({order_id:o}).host("api").ta().end().then((function(o){var a=o.body.data;o.body.success&&3===a.status?(s.setData(e({},a,{title:"购买成功",desc:[{type:"text",text:"购买成功，请注意查收短信或至活动首页 - "},{type:"link",text:"“购买记录”",handler:"toRecordList"},{type:"text",text:"中查看"}],descIsArray:!0,iconType:"success",btnText:"返回",btnHandler:"back"})),s.stats("view","b_movie_r59xkvcb_mv",{pagesource:s.options.pagesource,status:1})):o.body.success&&2===a.status?(s.setData(e({},a,r[a.status])),s.stats("view","b_movie_r59xkvcb_mv",{pagesource:s.options.pagesource,status:0})):(s.setData({title:"出错了",desc:t.getPropSafely("body.error.message",o,"未知原因，请刷新或返回"),iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchHook"}),s.reportError({message:"虚拟商品-请求订单结果报错-res",res:o}))})).catch((function(e){s.toast(e.message),s.setData({title:"未知错误",desc:"请刷新重试或者返回",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchHook"}),s.reportError({message:"虚拟商品-请求订单结果出错-catch",error:{stack:e.stack,message:e.message},requestHeader:a})}))},toRecordList:function(){wx.navigateTo({url:"/pages/membercard/coupons"})}});t.MoviePage(a)}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/pay-result/virtual-goods.js'});require("pages/goods/pay-result/virtual-goods.js");$gwx13_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_4 || [];
function gz$gwx13_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'content']])
Z([[2,'!=='],[[6],[[7],[3,'cashierMoney']],[3,'value']],[1,undefined]])
Z([3,'info-cell one-px-border-both'])
Z(z[1])
Z([[10],[[7],[3,'cashierMoney']]])
Z([3,'listItem'])
Z([[6],[[7],[3,'couponNum']],[3,'value']])
Z([[10],[[7],[3,'couponNum']]])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_4=true;
var x=['./pages/goods/refund/apply.wxml','../../../tpl/_apply.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_4_1()
var lMF=e_[x[0]].i
var aNF=e_[x[0]].j
_ai(lMF,x[1],e_,x[0],1,1)
var tOF=_v()
_(r,tOF)
if(_oz(z,0,e,s,gg)){tOF.wxVkey=1
var ePF=_v()
_(tOF,ePF)
if(_oz(z,1,e,s,gg)){ePF.wxVkey=1
var bQF=_n('view')
_rz(z,bQF,'class',2,e,s,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,3,e,s,gg)){oRF.wxVkey=1
var oTF=_v()
_(oRF,oTF)
var fUF=_oz(z,5,e,s,gg)
var cVF=_gd(x[0],fUF,e_,d_)
if(cVF){
var hWF=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oTF.wxXCkey=3
cVF(hWF,hWF,oTF,gg)
gg.f=cur_globalf
}
else _w(fUF,x[0],1,476)
}
var xSF=_v()
_(bQF,xSF)
if(_oz(z,6,e,s,gg)){xSF.wxVkey=1
var oXF=_v()
_(xSF,oXF)
var cYF=_oz(z,8,e,s,gg)
var oZF=_gd(x[0],cYF,e_,d_)
if(oZF){
var l1F=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oXF.wxXCkey=3
oZF(l1F,l1F,oXF,gg)
gg.f=cur_globalf
}
else _w(cYF,x[0],1,581)
}
oRF.wxXCkey=1
xSF.wxXCkey=1
_(ePF,bQF)
}
ePF.wxXCkey=1
}
_ic(x[2],e_,x[0],e,s,r,gg);
tOF.wxXCkey=1
lMF.pop()
aNF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/refund/apply.wxml'] = [$gwx13_XC_4, './pages/goods/refund/apply.wxml'];else __wxAppCode__['pages/goods/refund/apply.wxml'] = $gwx13_XC_4( './pages/goods/refund/apply.wxml' );
	;__wxRoute = "pages/goods/refund/apply";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/refund/apply.js";define("pages/goods/refund/apply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},t=getApp(),r={order_id:"",order_st:""};t.MoviePage({val_cid:"c_movie_jl8wnh1p",val_val:r,data:{},onLoad:function(o){var n=this;this.setData(o);var a=o.orderId;this.loading(),t.request().get("/goods/trade/refundFromOrderDetail.json").header({token:t.$user.token}).query({orderId:a,token:t.$user.token,refundMethod:1,iuuid:t.$uuidV2}).host("api").ta().end().then((function(t){var o=t.body.data,d=o.refundApplyInfoMap,s=o.status,u=d[1];u=d[u.canRefundCouponQuantity];var i=e({},u,{status:s,content:u.skuList,mode:{info:"原路退回",remarks:u.desc},cashierMoney:{info:"现金",value:!!parseFloat(u.cashierMoney),text:u.cashierMoney+"元"},couponNum:{info:"优惠券",value:!!parseFloat(u.couponNum),text:""+u.couponNum}});n.setData(i),r.order_id=a,r.order_st=s})).catch((function(e){n.handleError(e,"page"),n.reportError(e)})).then((function(){n.loading(!1)}))},submitApply:function(){var e=this,r=this.data,o=r.orderId,n=r.canRefundCouponQuantity,a=r.status;t.request().get("/goods/trade/refund.json").header({token:t.$user.token}).query({orderId:o,token:t.$user.token,refundQuantity:n}).host("api").ta().end().then((function(t){if(t.body.success){var r=t.body.data.currentRefundCouponSet[0],n={url:"/pages/goods/refund/detail?orderId="+o+"&code="+r};wx.redirectTo(n)}else{var a=t.body.errMsg||t.body.message;e.toast(a||"服务器异常，请稍后再试")}})).then((function(t){return e.handleError(t)})),this.stats("b_movie_ty1ja0qj_mc",{order_id:o,order_st:a})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/refund/apply.js'});require("pages/goods/refund/apply.js");$gwx13_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_5 || [];
function gz$gwx13_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_5=true;
var x=['./pages/goods/refund/detail.wxml','../../../tpl/_detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_5_1()
var t3F=e_[x[0]].i
var e4F=e_[x[0]].j
_ai(t3F,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
t3F.pop()
e4F.pop()
e4F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/refund/detail.wxml'] = [$gwx13_XC_5, './pages/goods/refund/detail.wxml'];else __wxAppCode__['pages/goods/refund/detail.wxml'] = $gwx13_XC_5( './pages/goods/refund/detail.wxml' );
	;__wxRoute = "pages/goods/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/refund/detail.js";define("pages/goods/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t={order_id:"",order_st:""};e.MoviePage({val_cid:"c_movie_4hi7q2k1",val_val:t,data:{theme:e.$theme},onLoad:function(e){var t=this;this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return t.handleError(e,"page")})).then((function(){t.loading(!1)}))},fetchRefundCouponList:function(){var t=this.data.orderId;return e.request().get("/goods/trade/order/"+t+"/refundCouponList.json").header({token:e.$user.token}).proxy("api").end().then((function(e){return e.body.data}))},fetchRefundData:function(){var n=this,o=this.data,s=o.orderId,r=o.code;return(r?Promise.resolve(r):this.fetchRefundCouponList().then((function(e){var t=Object.keys(e)[0];return n.data.code=t,t}))).then((function(t){return e.request().get("/goods/trade/refundDetail.json").header({token:e.$user.token}).query({orderId:s,couponCode:t}).host("api").ta().end()})).then((function(e){var o=e.body.data,r=o.refundInfo,a=o.myProgress,i=o.mtProgresses,d=o.refundComplete,u=o.status,c=r.totalMoney,h=r.cashierMoney,l=r.cashierDetails,f=r.couponMoney,p=r.balanceCardMoney,v=[],g=a||[],m=i||[],_=[],y=[];if(f=+f,h=+h,c=+c,p=+p,t.order_id=s,t.order_st=u,f&&_.push(f+"元代金券直接返回用户账户"),p&&_.push(p+"元猫享卡直接返回用户账户"),h&&l)if(l.length>1)_.push(h+"元分"+l.length+"笔返回"),l.map((function(e,t){_.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),y.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),v.push("第"+(t+1)+"笔："+e.time)}));else{var C=l[0],D=C.toAccounts,I=C.time;D&&D.length&&(1===D.length&&f?_.push("剩余金额退回"+D[0]):D.map((function(e){_.push(e)}))),I&&v.push(I)}m.length>1?m.map((function(e,t){return e.text=y[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===m.length&&m[0].progresses&&(g=(g.slice(0,g.length-1)||[]).concat(m[0].progresses[0].nodes)),g.map((function(e){e.desc=e.desc&&e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):e.title}));var x={status:u,refundComplete:d,totalMoney:{info:"退款金额",isMoney:!0,value:!!parseFloat(c),text:c+"元",isFirst:!0},accounts:{info:"退回账户",value:_.length&&(!!h||!!f||!!p),isList:!0,textList:_},time:{info:"到账时间",value:v.length,isList:!0,textList:v},process:{mySteps:g,mtSteps:m}};n.setData(x)})).catch((function(e){n.handleError(e,"page"),n.reportError(e)}))},onReady:function(){},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData())}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},onPullDownRefresh:function(){var e=this;this.fetchRefundData().then((function(t){return e.handleError(t)}))},phoneCall:function(e){var t=this,n=this.data,o=n.status,s=n.orderId;wx.makePhoneCall({phoneNumber:e.target.dataset.num,success:function(){t.stats("b_movie_ov9sdyxs_mc",{order_id:s,order_st:o})}}),this.stats("view","b_movie_xl3s4org_mv",{order_id:s,order_st:o})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/refund/detail.js'});require("pages/goods/refund/detail.js");$gwx13_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_6 || [];
function gz$gwx13_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[7],[3,'showText']])
Z([[7],[3,'showFailPrompt']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_6=true;
var x=['./pages/goods/ticket-machine-pay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_6_1()
var o6F=e_[x[0]].j
var x7F=_n('view')
_rz(z,x7F,'class',0,e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,1,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,2,e,s,gg)){f9F.wxVkey=1
}
o8F.wxXCkey=1
f9F.wxXCkey=1
_(r,x7F)
_ic(x[1],e_,x[0],e,s,r,gg);
o6F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/ticket-machine-pay.wxml'] = [$gwx13_XC_6, './pages/goods/ticket-machine-pay.wxml'];else __wxAppCode__['pages/goods/ticket-machine-pay.wxml'] = $gwx13_XC_6( './pages/goods/ticket-machine-pay.wxml' );
	;__wxRoute = "pages/goods/ticket-machine-pay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/ticket-machine-pay.js";define("pages/goods/ticket-machine-pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},t=getApp();require("../../scripts/user");t.MoviePage({unPayStatus:!1,data:{cinema:{cinemaId:0},goods:null,amount:1,showText:!0,failText:"支付失败，请重新扫码支付。",btnText:"确定",showFailPrompt:!1},onLoad:function(e){var r=this;this.options=e,this.setData({cinema:{cinemaId:e.cinemaId}}),t.checkLogin((function(){r.startOrder()}))},startOrder:function(e){this.riskParamEv=e,this.updateCode(),this.fetchGoods()},fetchGoods:function(){var e=this,r=this.options,n=r.dealId,o=r.cinemaId;return t.request().get("/goods/queryDealById.json").header("token",t.$user.token).query({uuid:t.$uuid,dealId:n,cinemaId:o,channelId:"140002",userid:t.$user.userId,ci:t.$location.city?t.$location.city.id:1}).host("api").ta().end().then((function(t){if(t.body&&t.body.success){var r=t.body.data.dealDetail;return e.setData({goods:r}),t.body.data}})).then((function(){return e.fetchPreOrder()})).catch((function(t){e.data.goods?e.handleError(t):e.handleError(t,!0),e.reportError(t)}))},fetchPreOrder:function(){var e=this,r=this.options,n=r.dealId,o=r.cinemaId,i=r.quantity,a=this.data.goods,c=a.promotionId,s=a.category,u=a.price,d=t.isIphone?1:2;return t.request().post("/gprice/preOrder.json").query({uuid:t.$uuid,dealId:n,cinemaId:o,promotionId:c,category:s,price:u,channelId:"140002",withDiscountCard:1,ci:t.$location.city?t.$location.city.id:1,clientType:t.clientType,voucherList:[],needRecommend:!0,platform:d,quantity:i-0}).host("api").ta().end().then((function(t){var r=t.body,n=r.data,o=r.errMsg;o?e.toast(o):(n.amount=n.pricePackage.quantity,e.setData(n),e.onSubmit())})).catch((function(t){e.handleError(t,!0),e.reportError(t)}))},updateCode:function(){var e=this;delete this.data.code,t.wx2promiseify(wx.login).then((function(t){e.setData({code:t.code})}))},onSubmit:t.noRepeatPromise((function(){this.unPayStatus?this.toast("订单取消中，请稍后重试"):this.submitPay()})),submitPay:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(o,i){try{var a=t[o](i),c=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function r(){var n,o,i,a,c,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.options.cinemaId,o=e.data,i=o.amount,a=o.goods,c=o.pricePackage.totalOriginSellPrice,r.next=4,t.deviceInfoByQQ(e.riskParamEv).catch((function(t){return e.reportError(t)}));case 4:return s=r.sent,r.abrupt("return",t.request().post("/trade/submitSellOrder.json").header("token",t.$user.token).header("content-type","application/x-www-form-urlencoded").query({userid:t.$user.userId,client:"iphone",uuid:t.$uuid||t.$user.openId}).send({userPhone:t.$user.mobile,dealList:JSON.stringify([{dealId:a.dealId,quantity:i}]),cinemaId:n,payMoney:c,openid:t.$user.openId,channelId:"140002",clientType:"wechat_small_program",ci:t.$location.city?t.$location.city.id:1,wxAppId:t.appId,deviceInfoByQQ:s,code:e.options.code}).host("api").ta().end().then((function(t){if(!t.body.success){var r=t.body,n=r.errCode,o=r.errMsg;return n&&1e4===n?wx.showModal({content:o,showCancel:!1,confirmText:"知道了",success:function(){e.fetchPreOrder()}}):n&&5220001===n?e.setData({btnText:"知道了",failText:"二维码失效，请重新选购商品。"}):e.toast(t.body.errMsg||"服务器异常，请稍后再试"),void e.cancelOrder()}var i=t.body.data,a=i.priceChangeTips,c=i.url,s=i.disOrderId,u=i.payCode;return 503===i.fallBackStatus?void wx.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1}):(e.stats("order","b_eizxwi6g",{orderId:s,index:e.options.index}),u?e.paySuccess(s):e.requestPay(c,s,a))})).catch((function(t){e.fetchPreOrder(),e.handleError(t),e.reportError(t)})));case 6:case"end":return r.stop()}}),r,e)})))()},paySuccess:function(e){var t="./order-result?disOrderId="+e;wx.redirectTo({url:t})},requestPay:function(r,n,o){var i=this;if(r)return this.unPayStatus=!0,new Promise((function(a,c){var s=e({},JSON.parse(r),{success:function(e){i.paySuccess(n)},complete:function(e){e.errMsg&&-1!==e.errMsg.indexOf("cancel")?i.cancelOrder():a(e)}});o?wx.showModal({content:o,showCancel:!0,confirmText:"知道了",success:function(e){e.confirm?wx.requestPayment(s):e.cancel&&i.cancelOrder(n).then((function(e){return wx.redirectTo({url:"./buy?"+t.queryStringify(i.options)})})).catch((function(e){wx.redirectTo({url:"./buy?"+t.queryStringify(i.options)}),i.reportError(e)}))}}):wx.requestPayment(s)}))},cancelOrder:function(){this.setData({showText:!1,showFailPrompt:!0})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/ticket-machine-pay.js'});require("pages/goods/ticket-machine-pay.js");