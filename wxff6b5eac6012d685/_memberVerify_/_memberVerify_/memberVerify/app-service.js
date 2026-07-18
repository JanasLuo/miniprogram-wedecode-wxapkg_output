var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['memberVerify/pages/checkDetails/checkDetails.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/index/index.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/memberChoose/memberChoose.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/memberWrite/memberWrite.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/personMemberWrite/personMemberWrite.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/submitCheck/submitCheck.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
		__wxAppCode__['memberVerify/pages/unitMemberWrite/unitMemberWrite.json'] = {"navigationBarTitleText":"会员网认证","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['memberVerify/chunk_0',['memberVerify/pages/checkDetails/checkDetails',]],['memberVerify/chunk_1',['memberVerify/pages/index/index',]],['memberVerify/chunk_2',['memberVerify/pages/memberChoose/memberChoose',]],['memberVerify/chunk_3',['memberVerify/pages/memberWrite/memberWrite',]],['memberVerify/chunk_4',['memberVerify/pages/personMemberWrite/personMemberWrite',]],['memberVerify/chunk_5',['memberVerify/pages/personRoleChoose/personRoleChoose',]],['memberVerify/chunk_6',['memberVerify/pages/submitCheck/submitCheck',]],['memberVerify/chunk_7',['memberVerify/pages/unitMemberWrite/unitMemberWrite',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={"m_./memberVerify/pages/checkDetails/checkDetails.wxml:status":np_0,"m_./memberVerify/pages/memberWrite/memberWrite.wxml:status":np_1,"m_./memberVerify/pages/personRoleChoose/personRoleChoose.wxml:status":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./memberVerify/pages/checkDetails/checkDetails.wxml']={};
f_['./memberVerify/pages/checkDetails/checkDetails.wxml']['status'] =nv_require("m_./memberVerify/pages/checkDetails/checkDetails.wxml:status");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (({nv_formatStatus:((function (nv_value){var nv_statusStr = '';switch(nv_value){case 0:nv_statusStr = '审核中';break;case 1:nv_statusStr = '已认证';break;case 3:nv_statusStr = '未认证';break;case 4:nv_statusStr = '已认证，续费审核中';break;default:nv_statusStr = '';};return(nv_statusStr)})),}));return nv_module.nv_exports;}

f_['./memberVerify/pages/memberWrite/memberWrite.wxml']={};
f_['./memberVerify/pages/memberWrite/memberWrite.wxml']['status'] =nv_require("m_./memberVerify/pages/memberWrite/memberWrite.wxml:status");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = (({nv_formatStatus:((function (nv_value){var nv_statusStr = '';switch(nv_value){case 0:nv_statusStr = '审核中';break;case 1:nv_statusStr = '已认证';break;case 3:nv_statusStr = '未认证';break;case 4:nv_statusStr = '已认证，续费审核中';break;default:nv_statusStr = '';};return(nv_statusStr)})),}));return nv_module.nv_exports;}

f_['./memberVerify/pages/personRoleChoose/personRoleChoose.wxml']={};
f_['./memberVerify/pages/personRoleChoose/personRoleChoose.wxml']['status'] =nv_require("m_./memberVerify/pages/personRoleChoose/personRoleChoose.wxml:status");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (({nv_formatStatus:((function (nv_value){var nv_statusStr = '';switch(nv_value){case 0:nv_statusStr = '审核中';break;case 1:nv_statusStr = '已认证';break;case 3:nv_statusStr = '未认证';break;case 4:nv_statusStr = '已认证，续费审核中';break;default:nv_statusStr = '';};return(nv_statusStr)})),}));return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx10();$gwx10_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
function gz$gwx10_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'check-detail-body'])
Z([[2,'=='],[[7],[3,'memberType']],[1,'1']])
Z([3,'check-detail'])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[6],[[7],[3,'detailsInfo']],[3,'memberBaseInfo']]])
Z(z[3])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'3']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'3']]],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'3']]],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'3']]]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalAssessorStatus']],[1,'3']]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalCoachStatus']],[1,'3']]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalPlayerStatus']],[1,'3']]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'normalRefereeStatus']],[1,'3']]])
Z([[2,'=='],[[7],[3,'memberType']],[1,'2']])
Z(z[2])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamAssociationStatus']],[1,'3']]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamTrainOrgStatus']],[1,'3']]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamEnterpriseStatus']],[1,'3']]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamSchoolStatus']],[1,'3']]])
Z([[2,'&&'],[[7],[3,'detailsInfo']],[[2,'!='],[[6],[[7],[3,'detailsInfo']],[3,'teamEvaluateOrgStatus']],[1,'3']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_0=true;
var x=['./memberVerify/pages/checkDetails/checkDetails.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,5,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oD,oH)
if(_oz(z,6,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(oD,cI)
if(_oz(z,7,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oD,oJ)
if(_oz(z,8,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oD,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(xC,oD)
}
else if(_oz(z,10,e,s,gg)){xC.wxVkey=2
var aL=_n('view')
_rz(z,aL,'class',11,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,12,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,13,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
if(_oz(z,14,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(aL,oP)
if(_oz(z,15,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(aL,xQ)
if(_oz(z,16,e,s,gg)){xQ.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(xC,aL)
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/checkDetails/checkDetails.wxml'] = [$gwx10_XC_0, './memberVerify/pages/checkDetails/checkDetails.wxml'];else __wxAppCode__['memberVerify/pages/checkDetails/checkDetails.wxml'] = $gwx10_XC_0( './memberVerify/pages/checkDetails/checkDetails.wxml' );
	;__wxRoute = "memberVerify/pages/checkDetails/checkDetails";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/checkDetails/checkDetails.js";define("memberVerify/pages/checkDetails/checkDetails.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/request");Page({data:{detailsInfo:{},memberType:""},onLoad:function(e){var t=e.memberType;this.setData({memberType:t}),this.getRoleInfo()},addPersonRole:function(){wx.navigateTo({url:"../personRoleChoose/personRoleChoose?certificationFlag=1"})},addUnitRole:function(){wx.navigateTo({url:"../memberWrite/memberWrite?memberType="+this.data.memberType})},getRoleInfo:function(){var a=this;t.post(e.globalData.ctaUrl+"approvalData/queryAllRole",{},(function(e){e.data.success?a.setData({detailsInfo:e.data.data}):wx.showToast({title:e.data.msg,icon:"none",duration:1500})}))},certificationCheckDetails:function(e){var t=JSON.stringify(this.data.detailsInfo.memberBaseInfo),a=JSON.stringify(this.data.detailsInfo.memberBaseInfoStatus);wx.navigateTo({url:"../memberWrite/memberWrite?memberType="+this.data.memberType+"&memberInfo="+t+"&memberBaseInfoStatus="+a})},personCheckDetails:function(e){var t=e.currentTarget.id,a=JSON.stringify(this.data.detailsInfo[t]),o=t+"Status",r=this.data.detailsInfo[o],i="";"normalPlayer"==t?i="1":"normalCoach"==t?i="2":"normalReferee"==t?i="3":"normalAssessor"==t&&(i="4"),"0"==r?wx.showToast({title:"该角色正在审核中，请等待审核结果",icon:"none",duration:1500}):wx.navigateTo({url:"../personMemberWrite/personMemberWrite?personMemberRoleType="+i+"&memberInfo="+a+"&personNormalInfoStatus="+r})},unitCheckDetails:function(e){var t=e.currentTarget.id,a=JSON.stringify(this.data.detailsInfo[t]),o=t+"Status",r=this.data.detailsInfo[o],i="";"teamAssociation"==t?i="1":"teamTrainOrg"==t?i="2":"teamEnterprise"==t?i="3":"teamSchool"==t?i="4":"teamEvaluateOrg"==t&&(i="5"),"0"==r?wx.showToast({title:"该角色正在审核中，请等待审核结果",icon:"none",duration:1500}):wx.navigateTo({url:"../unitMemberWrite/unitMemberWrite?unitMemberRoleType="+i+"&memberInfo="+a+"&unitInfoStatus="+r})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/checkDetails/checkDetails.js'});require("memberVerify/pages/checkDetails/checkDetails.js");$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isRegister']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./memberVerify/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/index/index.wxml'] = [$gwx10_XC_1, './memberVerify/pages/index/index.wxml'];else __wxAppCode__['memberVerify/pages/index/index.wxml'] = $gwx10_XC_1( './memberVerify/pages/index/index.wxml' );
	;__wxRoute = "memberVerify/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/index/index.js";define("memberVerify/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/request"),o=require("../../../utils/util"),a=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)},n=function(e){return e?!!/^1[3456789]\d{9}$/.test(e)||(wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1):(wx.showToast({title:"请填写手机号",icon:"none",duration:1500}),!1)};Page({data:{isRegister:!1,registerInfo:{},loginParams:{},count:60,code:"",showCodeBtn:!0,hidePwdFlag:!0,eyeImage:"../../images/closed.png"},onLoad:function(e){wx.removeStorageSync("hywToken");var t=e.code,o={code:t,openId:wx.getStorageSync("openId")};this.setData({code:t,loginParams:o}),this.imctaLogin()},imctaLogin:function(){var t=this,o=t.data.loginParams;wx.request({url:e.globalData.url+"tp-base/api/imcta/api/imctaLogin",method:"get",data:o,success:function(e){if(e.data.success)wx.setStorageSync("hywToken",e.data.token),t.queryAccountType();else if(e.data.needregist){var o=t.data.registerInfo;o.phone=e.data.phone,t.setData({registerInfo:o,isRegister:!0})}else wx.showToast({title:e.data.msg,icon:"none",duration:1500})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(e){}})}})},queryAccountType:function(){t.post(e.globalData.ctaUrl+"account/queryAccountType",{},(function(e){var t=e.data.roleType;"0"==e.data.memberBaseInfoStatus?"0"==t||"1"==t?wx.redirectTo({url:"../memberChoose/memberChoose"}):"2"==t&&wx.redirectTo({url:"../checkDetails/checkDetails?memberType=2"}):"1"==t&&wx.redirectTo({url:"../checkDetails/checkDetails?memberType=1"})}))},hideShowPwd:function(){this.data.hidePwdFlag?this.setData({hidePwdFlag:!1,eyeImage:"../../images/open.png"}):this.setData({hidePwdFlag:!0,eyeImage:"../../images/closed.png"})},clickSendCode:function(){var o=this,a=this.data.registerInfo;if(n(a.phone)){var i={phone:a.phone};t.requestGet(e.globalData.ctaUrl+"account/getVerificationCode",i,(function(e){console.log("验证码",e),e.data.success?(o.countdownControl(),o.setData({showCodeBtn:!1})):wx.showToast({title:e.data.msg,icon:"none",duration:1500})}))}},clickSubmit:function(){var t,i=this.data.registerInfo;n(i.phone)&&(a(i.code,"请填写短信验证码")&&((t=i.password)?t.length>=8&&t.length<=20||(wx.showToast({title:"请输入8-20位登录密码",icon:"none",duration:1500}),0):(wx.showToast({title:"请输入登录密码(8-20位)",icon:"none",duration:1500}),0))&&a(i.confirmPwd,"请填写确认密码")&&function(e,t){if(e&&t)return e===t||(wx.showToast({title:"两次输入密码不一致",icon:"none",duration:1500}),!1)}(i.confirmPwd,i.password)&&o.posts(e.globalData.url+"tp-base/api/imcta/account/register",i,(function(e){e.data.success?(wx.setStorageSync("hywToken",e.data.hywToken),wx.redirectTo({url:"../memberChoose/memberChoose"})):wx.showToast({title:e.data.msg,icon:"none",duration:1500})})))},countdownControl:function(){var e=this,t=60,o=setInterval((function(){e.setData({count:t--,showCodeBtn:!1},(function(){0===t&&(clearInterval(o),e.setData({showCodeBtn:!0,count:60}))}))}),1e3)},inputValue:function(e){var t=e.currentTarget.id,o=e.detail.value,a=this.data.registerInfo;"fieldPhone"===t?a.phone=o:"fieldCode"===t?a.code=o:"fieldPassword"===t?a.password=o:"fieldConfirmPwd"===t&&(a.confirmPwd=o),this.setData({registerInfo:a})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/index/index.js'});require("memberVerify/pages/index/index.js");$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./memberVerify/pages/memberChoose/memberChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/memberChoose/memberChoose.wxml'] = [$gwx10_XC_2, './memberVerify/pages/memberChoose/memberChoose.wxml'];else __wxAppCode__['memberVerify/pages/memberChoose/memberChoose.wxml'] = $gwx10_XC_2( './memberVerify/pages/memberChoose/memberChoose.wxml' );
	;__wxRoute = "memberVerify/pages/memberChoose/memberChoose";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/memberChoose/memberChoose.js";define("memberVerify/pages/memberChoose/memberChoose.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/request");Page({data:{buttonClicked:!1},chooseMemberNext:function(r){t.buttonClicked(this);var a=r.currentTarget.id,i="";if("personMember"==a?i="1":"unitMember"==a&&(i="2"),i){var u={type:i};t.posts(e.globalData.ctaUrl+"account/updateMemberType",u,(function(e){e.data.success&&wx.navigateTo({url:"../memberWrite/memberWrite?memberType="+i})}))}}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/memberChoose/memberChoose.js'});require("memberVerify/pages/memberChoose/memberChoose.js");$gwx10_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_3 || [];
function gz$gwx10_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'memberType']],[1,'1']])
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'memberBaseInfoDisabled']],[[2,'=='],[[7],[3,'memberBaseInfoStatus']],[1,'1']]]])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[6],[[7],[3,'memberInfo']],[3,'cardPicFront']])
Z([3,'item list_img_padding idcard-view'])
Z(z[2])
Z(z[9])
Z(z[9])
Z([[6],[[7],[3,'memberInfo']],[3,'cardPicBack']])
Z(z[10])
Z(z[2])
Z(z[14])
Z(z[14])
Z(z[2])
Z([[2,'=='],[[7],[3,'memberType']],[1,'2']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_3=true;
var x=['./memberVerify/pages/memberWrite/memberWrite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_3_1()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
var cW=_n('view')
var lY=_n('view')
_rz(z,lY,'class',1,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,2,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,3,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(lY,e2)
if(_oz(z,4,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(lY,b3)
if(_oz(z,5,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(lY,o4)
if(_oz(z,6,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(lY,x5)
if(_oz(z,7,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(lY,o6)
if(_oz(z,8,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(lY,f7)
if(_oz(z,9,e,s,gg)){f7.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',10,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,11,e,s,gg)){o0.wxVkey=1
var cAB=_v()
_(o0,cAB)
if(_oz(z,12,e,s,gg)){cAB.wxVkey=1
}
cAB.wxXCkey=1
}
else{o0.wxVkey=2
var oBB=_v()
_(o0,oBB)
if(_oz(z,13,e,s,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
}
o0.wxXCkey=1
_(f7,h9)
}
else{f7.wxVkey=2
}
var c8=_v()
_(lY,c8)
if(_oz(z,14,e,s,gg)){c8.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',15,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,16,e,s,gg)){aDB.wxVkey=1
var tEB=_v()
_(aDB,tEB)
if(_oz(z,17,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
else{aDB.wxVkey=2
var eFB=_v()
_(aDB,eFB)
if(_oz(z,18,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
}
aDB.wxXCkey=1
_(c8,lCB)
}
else{c8.wxVkey=2
}
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
_(cW,lY)
var oX=_v()
_(cW,oX)
if(_oz(z,19,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(oV,cW)
}
else if(_oz(z,20,e,s,gg)){oV.wxVkey=2
}
oV.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/memberWrite/memberWrite.wxml'] = [$gwx10_XC_3, './memberVerify/pages/memberWrite/memberWrite.wxml'];else __wxAppCode__['memberVerify/pages/memberWrite/memberWrite.wxml'] = $gwx10_XC_3( './memberVerify/pages/memberWrite/memberWrite.wxml' );
	;__wxRoute = "memberVerify/pages/memberWrite/memberWrite";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/memberWrite/memberWrite.js";define("memberVerify/pages/memberWrite/memberWrite.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),a=getApp(),t=require("../../../utils/request"),i=function(e,a){if(0==a){return!1!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)}if(1==a)return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14);if(2==a)return e.length<18?"":parseInt(e.substr(16,1))%2==1?"1":"2";if(3==a){var t=new Date,i=t.getFullYear(),r=t.getFullYear()-e.substring(6,10)-1;return e.substring(6,10)<i&&r++,r}},r=function(e,a){return!!e||(wx.showToast({title:a,icon:"none",duration:1500}),!1)};Page({data:{buttonClicked:!1,checkedUnitMemberRoleType:"",unitMemberRoleTypeArray:[{value:"1",name:"协会",disabled:!1,roleStatus:"",roleImg:"../../images/unit-association.png"},{value:"2",name:"培训",disabled:!1,roleStatus:"",roleImg:"../../images/unit-train.png"},{value:"3",name:"企业",disabled:!1,roleStatus:"",roleImg:"../../images/unit-enterprise.png"},{value:"4",name:"学校",disabled:!1,roleStatus:"",roleImg:"../../images/unit-school.png"},{value:"5",name:"评测",disabled:!1,roleStatus:"",roleImg:"../../images/unit-evaluate.png"}],memberType:"1",name:"",region:["省"," 市"," 区"],memberInfo:{},sexIndex:-1,sexArray:[{value:"1",label:"男"},{value:"2",label:"女"}],cardTypeIndex:-1,nationalityIndex:-1,nationIndex:-1,cardTypeArray:[],nationalityArray:[],nationArray:[],memberBaseInfoStatus:0,memberBaseInfoDisabled:!1},onShow:function(){},onLoad:function(e){var a=e.memberType,t=this.data.sexArray;if(this.setData({memberType:a}),"1"==a){var i={},r=e.memberBaseInfoStatus;e.hasOwnProperty("memberInfo")&&(i=JSON.parse(e.memberInfo)),"{}"!==JSON.stringify(i)&&this.setData({memberBaseInfoDisabled:!0});var n=i,o=n.province,s=void 0===o?"省":o,l=n.city,d=void 0===l?" 市":l,u=n.county,c=void 0===u?" 区":u,m=i.sex,f=void 0===m?"":m,y=(t||[]).findIndex((function(e){return e.value==f}));this.setData({memberInfo:i,sexIndex:y,region:[s,d,c],memberBaseInfoStatus:r}),this.getCountryList(),this.getNationalList(),this.getCardTypeList()}else"2"==a&&this.getRoleInfo()},clickCertification:function(){var e,i=this,n=this.data.memberInfo;r(n.name,"请填写姓名")&&(r(n.sex,"请选择性别")&&r(n.birthday,"请填写出生日期")&&r(n.nation,"请选择民族")&&r(n.nationality,"请选择国籍")&&r(n.cardType,"请选择证件类型")&&r(n.cardNum,"请填写身份证号")&&r(n.province,"请填写居住地")&&r(n.address,"请填写详细地址")&&r(n.cardPicFront,"请上传身份证正面照片")&&r(n.cardPicBack,"请上传身份证背面照片")&&(!(e=n.cardNum)||/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)||(wx.showToast({title:"请填写正确的身份证号",icon:"none",duration:1500}),0))&&t.posts(a.globalData.ctaUrl+"approvalData/saveMemberBaseInfo",n,(function(e){e.data.success?wx.navigateTo({url:"../personRoleChoose/personRoleChoose?memberType="+i.data.memberType}):wx.showToast({title:e.data.msg,icon:"none",duration:1500})})))},clickUnitMemberNext:function(){t.buttonClicked(this),this.data.checkedUnitMemberRoleType?wx.navigateTo({url:"../unitMemberWrite/unitMemberWrite?unitMemberRoleType="+this.data.checkedUnitMemberRoleType+"&memberType="+this.data.memberType}):wx.showToast({title:"请选择单位会员角色",icon:"none",duration:1500})},radioChange:function(e){this.setData({checkedUnitMemberRoleType:e.detail.value})},getRoleInfo:function(){var i=this;t.post(a.globalData.ctaUrl+"approvalData/queryAllRole",{},(function(a){if(a.data.success){var t=a.data.data;if("3"!=t.teamAssociationStatus){var r;i.setData((e(r={},"unitMemberRoleTypeArray[0].disabled",!0),e(r,"unitMemberRoleTypeArray[0].roleStatus",t.teamAssociationStatus),r))}if("3"!=t.teamTrainOrgStatus){var n;i.setData((e(n={},"unitMemberRoleTypeArray[1].disabled",!0),e(n,"unitMemberRoleTypeArray[1].roleStatus",t.teamTrainOrgStatus),n))}if("3"!=t.teamEnterpriseStatus){var o;i.setData((e(o={},"unitMemberRoleTypeArray[2].disabled",!0),e(o,"unitMemberRoleTypeArray[2].roleStatus",t.teamEnterpriseStatus),o))}if("3"!=t.teamSchoolStatus){var s;i.setData((e(s={},"unitMemberRoleTypeArray[3].disabled",!0),e(s,"unitMemberRoleTypeArray[3].roleStatus",t.teamSchoolStatus),s))}if("3"!=t.teamEvaluateOrgStatus){var l;i.setData((e(l={},"unitMemberRoleTypeArray[4].disabled",!0),e(l,"unitMemberRoleTypeArray[4].roleStatus",t.teamEvaluateOrgStatus),l))}}else wx.showToast({title:a.data.msg,icon:"none",duration:1500})}))},getCountryList:function(){var e=this;t.requestGet(a.globalData.ctaUrl+"dicCountry/queryList",{},(function(a){var t=e.data.memberInfo.nationality,i=void 0===t?"":t,r=a.data.data||[],n={};r.forEach((function(e,a){if("中国"==e.label)return n=e,void r.splice(a,1)})),r.unshift(n);var o=(r||[]).findIndex((function(e){return e.value==i}));e.setData({nationalityArray:r,nationalityIndex:o})}))},getNationalList:function(){var e=this;t.requestGet(a.globalData.ctaUrl+"dictionary/getNationalList",{},(function(a){var t=e.data.memberInfo.nation,i=void 0===t?"":t,r=(a.data.data||[]||[]).findIndex((function(e){return e.value==i}));e.setData({nationArray:a.data.data,nationIndex:r})}))},getCardTypeList:function(){var e=this;t.requestGet(a.globalData.ctaUrl+"dictionary/getCardTypeList",{},(function(a){var t=e.data.memberInfo.cardType,i=void 0===t?"":t,r=(a.data.data||[]||[]).findIndex((function(e){return e.value==i}));e.setData({cardTypeArray:a.data.data,cardTypeIndex:r})}))},inputValue:function(e){var a=e.currentTarget.id,t=e.detail.value,r=this.data.memberInfo;if("fieldName"===a)r.name=t;else if("fieldAddress"===a)r.address=t;else if("fieldSex"===a)r.sex=this.data.sexArray[t].value,this.setData({sexIndex:t});else if("fieldNation"===a)r.nation=this.data.nationArray[t].value,this.setData({nationIndex:t});else if("fieldNationality"===a)r.nationality=this.data.nationalityArray[t].value,this.setData({nationalityIndex:t});else if("fieldIdType"===a)r.cardType=this.data.cardTypeArray[t].value,this.setData({cardTypeIndex:t});else if("fieldIdcard"===a){if(r.cardNum=t,i(t,0)){var n=i(t,1),o=i(t,2);r.birthday=n,r.sex=o}}else"fieldBirthday"===a?r.birthday=t:"fieldRegion"===a?(r.province=t[0],r.city=t[1],r.county=t[2],this.setData({region:e.detail.value})):"cardPicFront"===a?this.uploader("cardPicFront"):"cardPicBack"===a&&this.uploader("cardPicBack");this.setData({memberInfo:r})},uploader:function(t){var i=this,r=this.data.memberInfo;wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(n){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var o=0;o<n.tempFiles.length;o++)if(n.tempFiles[o].size>25e6)return wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}}),!1;wx.uploadFile({url:a.globalData.ctaUrl+"file/uploadFile",filePath:n.tempFilePaths[0],name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){var a=JSON.parse(e.data);a.success?(r[t]=a.httpUrl,i.setData({memberInfo:r})):wx.showToast({title:a.msg,icon:"none",duration:2e3})}})}})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/memberWrite/memberWrite.js'});require("memberVerify/pages/memberWrite/memberWrite.js");$gwx10_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
function gz$gwx10_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'personNormalInfoDisabled']],[[2,'!='],[[7],[3,'personNormalInfoStatus']],[1,'3']]]])
Z([[2,'=='],[[7],[3,'personMemberRoleType']],[1,'1']])
Z(z[1])
Z(z[1])
Z([3,'item'])
Z([3,'display:block;'])
Z(z[1])
Z([3,'images_box'])
Z([[7],[3,'photoImgUrl']])
Z([3,'photoImgUrl'])
Z(z[1])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'personNormalInfoDisabled']],[[2,'!='],[[7],[3,'personNormalInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'photoImgUrl']],[3,'length']],[1,5]]])
Z(z[5])
Z(z[6])
Z(z[1])
Z(z[8])
Z([[7],[3,'qualificationImgUrl']])
Z([3,'qualificationImgUrl'])
Z(z[1])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'personNormalInfoDisabled']],[[2,'!='],[[7],[3,'personNormalInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'qualificationImgUrl']],[3,'length']],[1,5]]])
Z(z[0])
Z([[2,'||'],[[2,'=='],[[7],[3,'personMemberRoleType']],[1,'2']],[[2,'=='],[[7],[3,'personMemberRoleType']],[1,'3']]])
Z(z[1])
Z(z[5])
Z(z[6])
Z(z[1])
Z(z[8])
Z(z[17])
Z(z[18])
Z(z[1])
Z(z[20])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_4=true;
var x=['./memberVerify/pages/personMemberWrite/personMemberWrite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_4_1()
var oHB=_n('view')
var oJB=_n('view')
_rz(z,oJB,'class',0,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,1,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,2,e,s,gg)){cLB.wxVkey=1
var hMB=_n('view')
var oNB=_v()
_(hMB,oNB)
if(_oz(z,3,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,4,e,s,gg)){cOB.wxVkey=1
}
var oPB=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,7,e,s,gg)){lQB.wxVkey=1
}
var aRB=_n('view')
_rz(z,aRB,'class',8,e,s,gg)
var eTB=_v()
_(aRB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
if(_oz(z,11,xWB,oVB,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
return oXB
}
eTB.wxXCkey=2
_2z(z,9,bUB,e,s,gg,eTB,'item','index','photoImgUrl')
var tSB=_v()
_(aRB,tSB)
if(_oz(z,12,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(oPB,aRB)
lQB.wxXCkey=1
_(hMB,oPB)
var h1B=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,15,e,s,gg)){o2B.wxVkey=1
}
var c3B=_n('view')
_rz(z,c3B,'class',16,e,s,gg)
var l5B=_v()
_(c3B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
if(_oz(z,19,e8B,t7B,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
return b9B
}
l5B.wxXCkey=2
_2z(z,17,a6B,e,s,gg,l5B,'item','index','qualificationImgUrl')
var o4B=_v()
_(c3B,o4B)
if(_oz(z,20,e,s,gg)){o4B.wxVkey=1
}
o4B.wxXCkey=1
_(h1B,c3B)
o2B.wxXCkey=1
_(hMB,h1B)
oNB.wxXCkey=1
cOB.wxXCkey=1
_(cLB,hMB)
}
else{cLB.wxVkey=2
var oBC=_n('view')
_rz(z,oBC,'class',21,e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,22,e,s,gg)){fCC.wxVkey=1
var cDC=_v()
_(fCC,cDC)
if(_oz(z,23,e,s,gg)){cDC.wxVkey=1
}
cDC.wxXCkey=1
}
var hEC=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,26,e,s,gg)){oFC.wxVkey=1
}
var cGC=_n('view')
_rz(z,cGC,'class',27,e,s,gg)
var lIC=_v()
_(cGC,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_v()
_(bMC,xOC)
if(_oz(z,30,eLC,tKC,gg)){xOC.wxVkey=1
}
xOC.wxXCkey=1
return bMC
}
lIC.wxXCkey=2
_2z(z,28,aJC,e,s,gg,lIC,'item','index','qualificationImgUrl')
var oHC=_v()
_(cGC,oHC)
if(_oz(z,31,e,s,gg)){oHC.wxVkey=1
}
oHC.wxXCkey=1
_(hEC,cGC)
oFC.wxXCkey=1
_(oBC,hEC)
fCC.wxXCkey=1
_(cLB,oBC)
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,32,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
_(r,oHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/personMemberWrite/personMemberWrite.wxml'] = [$gwx10_XC_4, './memberVerify/pages/personMemberWrite/personMemberWrite.wxml'];else __wxAppCode__['memberVerify/pages/personMemberWrite/personMemberWrite.wxml'] = $gwx10_XC_4( './memberVerify/pages/personMemberWrite/personMemberWrite.wxml' );
	;__wxRoute = "memberVerify/pages/personMemberWrite/personMemberWrite";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/personMemberWrite/personMemberWrite.js";define("memberVerify/pages/personMemberWrite/personMemberWrite.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=getApp(),a=require("../../../utils/request"),o=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)};Page({data:{personMemberRoleType:"",memberInfo:{},levelIndex:-1,newDate:"",levelArray:[],personNormalInfoStatus:0,personNormalInfoDisabled:!1,qualificationImgUrl:[],photoImgUrl:[]},onShow:function(){},onLoad:function(e){var t=new Date,a={};this.setData({photoImgUrl:[],qualificationImgUrl:[]});var o=[],r=[],i=e.personMemberRoleType,n="";e.hasOwnProperty("personNormalInfoStatus")&&(n=e.personNormalInfoStatus),e.hasOwnProperty("memberInfo")&&(a=JSON.parse(e.memberInfo)),"{}"!==JSON.stringify(a)&&this.setData({personNormalInfoDisabled:!0}),a.hasOwnProperty("photo")&&(o=a.photo.split(",")),a.hasOwnProperty("qualification")&&(r=a.qualification.split(",")),this.setData({newDate:t,memberInfo:a,photoImgUrl:o,qualificationImgUrl:r,personMemberRoleType:i,personNormalInfoStatus:n}),this.getLevelList()},clickSubmitCheck:function(){var e=this,r="",i=this.data.memberInfo,n=this.data.personMemberRoleType;if("1"==this.data.personMemberRoleType){if(!o(i.height,"请填写身高"))return;if(!o(i.weight,"请填写体重"))return;if(!o(i.playYear,"请选择打球年限"))return;if(!o(i.photo,"请上传参赛照片"))return;if(!o(i.qualification,"请上传资格证书"))return}else if(!o(i.address,"请填写常驻地"))return;if("1"==n){a.posts(t.globalData.ctaUrl+"approvalData/saveNormalPlayer",i,(function(t){if(t.data.success){var a={orderNum:(t.data.order||{}).orderNum};e.getWXPayOrder(a)}else wx.showToast({title:t.data.msg,icon:"none",duration:1500})}))}else"2"==n?r="approvalData/saveNormalCoach":"3"==n?r="approvalData/saveNormalReferee":"4"==n&&(r="approvalData/saveNormalAssessor");"1"!=n&&a.posts(t.globalData.ctaUrl+r,i,(function(e){e.data.success?wx.reLaunch({url:"../submitCheck/submitCheck?memberType=1&personMemberRoleType="+n}):wx.showToast({title:e.data.msg,icon:"none",duration:1500})}))},getWXPayOrder:function(e){var o=this;a.posts(t.globalData.ctaUrl+"pay/getWXPayOrder",e,(function(t){t.data.success?o.queryPayState(e):wx.showToast({title:t.data.msg,icon:"none",duration:1500})}))},queryPayState:function(e){var o={payNum:e.orderNum,tradeType:1},r=this.data.personMemberRoleType;a.posts(t.globalData.ctaUrl+"pay/queryPayState",o,(function(e){e.data.success?wx.reLaunch({url:"../submitCheck/submitCheck?memberType=1&personMemberRoleType="+r}):wx.showToast({title:e.data.msg,icon:"none",duration:1500})}))},getLevelList:function(){var e=this,o=this.data.personMemberRoleType,r="";"1"==o?r="dictionary/athleteLevelList":"2"==o?r="dictionary/getCoachLevelList":"3"==o&&(r="dictionary/getRefereeLevelList"),r&&a.requestGet(t.globalData.ctaUrl+r,{},(function(t){var a=e.data.memberInfo.levelType,o=void 0===a?"":a,r=(t.data.data||[]||[]).findIndex((function(e){return e.value==o}));e.setData({levelArray:t.data.data,levelIndex:r})}))},deleteQualificationImg:function(e){var t=this,a=this,o=e.currentTarget.dataset.deindex,r=this.data.memberInfo,i=this.data.qualificationImgUrl;i.splice(o,1),a.setData({qualificationImgUrl:i},(function(){var e=t.data.qualificationImgUrl;r.qualification=e.toString(),a.setData({memberInfo:r})}))},deletePhotoImg:function(e){var t=this,a=this,o=e.currentTarget.dataset.deindex,r=this.data.memberInfo,i=this.data.photoImgUrl;i.splice(o,1),a.setData({photoImgUrl:i},(function(){var e=t.data.photoImgUrl;r.photo=e.toString(),a.setData({memberInfo:r})}))},inputValue:function(e){var t=e.currentTarget.id,a=e.detail.value,o=this.data.memberInfo;"fieldAthleteLevel"===t?(o.levelType=this.data.levelArray[a].value,this.setData({levelIndex:a})):"fieldAddress"===t?o.address=a:"fieldHeight"===t?o.height=a:"fieldWeight"===t?o.weight=a:"fieldPlayYear"===t?o.playYear=a:"fieldCompany"===t?o.company=a:"photo"===t?this.uploader("photo"):"qualification"===t&&this.uploader("qualification"),this.setData({memberInfo:o})},uploader:function(a){var o=this,r=this.data.memberInfo,i=[];"photo"==a?i=this.data.photoImgUrl:"qualification"==a&&(i=this.data.qualificationImgUrl);var n=5;i.length>0&&(n-=i.length);wx.chooseImage({count:n,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(n){var s=n.tempFilePaths;wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var l=0;l<n.tempFiles.length;l++)if(n.tempFiles[l].size>25e6)return wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}}),!1;for(var u=0;u<s.length;u++){var c=s[u];wx.uploadFile({url:t.globalData.ctaUrl+"file/uploadFile",filePath:c,name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){var t=JSON.parse(e.data);t.success?(i.push(t.httpUrl),"photo"==a?o.setData({photoImgUrl:i}):"qualification"==a&&o.setData({qualificationImgUrl:i}),r[a]=i.toString(),o.setData({memberInfo:r})):wx.showToast({title:t.msg,icon:"none",duration:2e3})}})}}})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/personMemberWrite/personMemberWrite.js'});require("memberVerify/pages/personMemberWrite/personMemberWrite.js");$gwx10_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_5 || [];
function gz$gwx10_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'member-info-progress'])
Z([3,'finish-progress'])
Z([[7],[3,'showCertificationFlag']])
Z(z[2])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_5=true;
var x=['./memberVerify/pages/personRoleChoose/personRoleChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_5_1()
var fQC=_n('view')
_rz(z,fQC,'class',0,e,s,gg)
var hSC=_n('view')
_rz(z,hSC,'class',1,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,2,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,3,e,s,gg)){cUC.wxVkey=1
}
oTC.wxXCkey=1
cUC.wxXCkey=1
_(fQC,hSC)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,4,e,s,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
_(r,fQC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.wxml'] = [$gwx10_XC_5, './memberVerify/pages/personRoleChoose/personRoleChoose.wxml'];else __wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.wxml'] = $gwx10_XC_5( './memberVerify/pages/personRoleChoose/personRoleChoose.wxml' );
	;__wxRoute = "memberVerify/pages/personRoleChoose/personRoleChoose";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/personRoleChoose/personRoleChoose.js";define("memberVerify/pages/personRoleChoose/personRoleChoose.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),a=getApp(),r=require("../../../utils/request");Page({data:{buttonClicked:!1,showCertificationFlag:!0,checkedPersonMemberRoleType:"",personMemberRoleTypeArray:[{value:"1",name:"我是运动员",disabled:!1,roleStatus:"",roleImg:"../../images/person-player.png"},{value:"2",name:"我是教练员",disabled:!1,roleStatus:"",roleImg:"../../images/person-coach.png"},{value:"3",name:"我是裁判员",disabled:!1,roleStatus:"",roleImg:"../../images/preson-referee.png"},{value:"4",name:"我是评测员",disabled:!1,roleStatus:"",roleImg:"../../images/preson-assessor.png"}]},onLoad:function(e){e.hasOwnProperty("certificationFlag")&&("1"==e.certificationFlag&&this.setData({showCertificationFlag:!1}));this.getRoleInfo()},clickPersonMemberNext:function(){r.buttonClicked(this);var e=this.data.checkedPersonMemberRoleType;e?wx.navigateTo({url:"../personMemberWrite/personMemberWrite?personMemberRoleType="+e}):wx.showToast({title:"请选择个人会员角色",icon:"none",duration:1500})},getRoleInfo:function(){var t=this;r.post(a.globalData.ctaUrl+"approvalData/queryAllRole",{},(function(a){if(a.data.success){var r=a.data.data;if("3"!=r.normalPlayerStatus){var o;t.setData((e(o={},"personMemberRoleTypeArray[0].disabled",!0),e(o,"personMemberRoleTypeArray[0].roleStatus",r.normalPlayerStatus),o))}if("3"!=r.normalCoachStatus){var s;t.setData((e(s={},"personMemberRoleTypeArray[1].disabled",!0),e(s,"personMemberRoleTypeArray[1].roleStatus",r.normalCoachStatus),s))}if("3"!=r.normalRefereeStatus){var l;t.setData((e(l={},"personMemberRoleTypeArray[2].disabled",!0),e(l,"personMemberRoleTypeArray[2].roleStatus",r.normalRefereeStatus),l))}if("3"!=r.normalAssessorStatus){var n;t.setData((e(n={},"personMemberRoleTypeArray[3].disabled",!0),e(n,"personMemberRoleTypeArray[3].roleStatus",r.normalAssessorStatus),n))}}else wx.showToast({title:a.data.msg,icon:"none",duration:1500})}))},radioChange:function(e){this.setData({checkedPersonMemberRoleType:e.detail.value})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/personRoleChoose/personRoleChoose.js'});require("memberVerify/pages/personRoleChoose/personRoleChoose.js");$gwx10_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_6 || [];
function gz$gwx10_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'memberType']],[1,'1']])
Z([[2,'=='],[[7],[3,'personMemberRoleType']],[1,'3']])
Z([[2,'=='],[[7],[3,'memberType']],[1,'2']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_6=true;
var x=['./memberVerify/pages/submitCheck/submitCheck.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_6_1()
var lWC=_n('view')
var aXC=_v()
_(lWC,aXC)
if(_oz(z,0,e,s,gg)){aXC.wxVkey=1
var tYC=_v()
_(aXC,tYC)
if(_oz(z,1,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
}
else if(_oz(z,2,e,s,gg)){aXC.wxVkey=2
}
aXC.wxXCkey=1
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/submitCheck/submitCheck.wxml'] = [$gwx10_XC_6, './memberVerify/pages/submitCheck/submitCheck.wxml'];else __wxAppCode__['memberVerify/pages/submitCheck/submitCheck.wxml'] = $gwx10_XC_6( './memberVerify/pages/submitCheck/submitCheck.wxml' );
	;__wxRoute = "memberVerify/pages/submitCheck/submitCheck";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/submitCheck/submitCheck.js";define("memberVerify/pages/submitCheck/submitCheck.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{personMemberRoleType:"",memberType:""},onLoad:function(e){var o=e.memberType,r="";e.hasOwnProperty("personMemberRoleType")&&(r=e.personMemberRoleType),this.setData({memberType:o,personMemberRoleType:r})},gotoBack:function(){wx.navigateTo({url:"../checkDetails/checkDetails?memberType="+this.data.memberType})},addPersonRole:function(){wx.navigateTo({url:"../personRoleChoose/personRoleChoose?certificationFlag=1"})},addUnitRole:function(){wx.navigateTo({url:"../memberWrite/memberWrite?memberType="+this.data.memberType})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/submitCheck/submitCheck.js'});require("memberVerify/pages/submitCheck/submitCheck.js");$gwx10_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_7 || [];
function gz$gwx10_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'unitInfoDisabled']],[[2,'!='],[[7],[3,'unitInfoStatus']],[1,'3']]]])
Z([[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'1']])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[6],[[7],[3,'memberInfo']],[3,'corporationCardFront']])
Z([3,'item list_img_padding idcard-view'])
Z(z[1])
Z(z[7])
Z(z[7])
Z([[6],[[7],[3,'memberInfo']],[3,'corporationCardBack']])
Z(z[8])
Z(z[1])
Z(z[12])
Z(z[12])
Z([[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'3']])
Z([[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'4']])
Z(z[1])
Z(z[18])
Z(z[1])
Z(z[1])
Z(z[18])
Z([[2,'||'],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'2']],[[2,'=='],[[7],[3,'unitMemberRoleType']],[1,'5']]])
Z(z[17])
Z([3,'item'])
Z([3,'display:block;'])
Z(z[1])
Z([3,'images_box'])
Z([[7],[3,'qualificationImgUrl']])
Z([3,'qualificationImgUrl'])
Z(z[1])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'unitInfoDisabled']],[[2,'!='],[[7],[3,'unitInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'qualificationImgUrl']],[3,'length']],[1,5]]])
Z(z[26])
Z(z[27])
Z(z[1])
Z(z[29])
Z([[7],[3,'otherFilesImgUrl']])
Z([3,'otherFilesImgUrl'])
Z(z[1])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'unitInfoDisabled']],[[2,'!='],[[7],[3,'unitInfoStatus']],[1,'3']]]],[[2,'<'],[[6],[[7],[3,'otherFilesImgUrl']],[3,'length']],[1,5]]])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_7=true;
var x=['./memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_7_1()
var b1C=_n('view')
var x3C=_n('view')
_rz(z,x3C,'class',0,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,1,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,2,e,s,gg)){f5C.wxVkey=1
var c6C=_n('view')
var h7C=_v()
_(c6C,h7C)
if(_oz(z,3,e,s,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,4,e,s,gg)){o8C.wxVkey=1
}
var c9C=_v()
_(c6C,c9C)
if(_oz(z,5,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(c6C,o0C)
if(_oz(z,6,e,s,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c6C,lAD)
if(_oz(z,7,e,s,gg)){lAD.wxVkey=1
var tCD=_n('view')
_rz(z,tCD,'class',8,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,9,e,s,gg)){eDD.wxVkey=1
var bED=_v()
_(eDD,bED)
if(_oz(z,10,e,s,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
}
else{eDD.wxVkey=2
var oFD=_v()
_(eDD,oFD)
if(_oz(z,11,e,s,gg)){oFD.wxVkey=1
}
oFD.wxXCkey=1
}
eDD.wxXCkey=1
_(lAD,tCD)
}
else{lAD.wxVkey=2
}
var aBD=_v()
_(c6C,aBD)
if(_oz(z,12,e,s,gg)){aBD.wxVkey=1
var xGD=_n('view')
_rz(z,xGD,'class',13,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,14,e,s,gg)){oHD.wxVkey=1
var fID=_v()
_(oHD,fID)
if(_oz(z,15,e,s,gg)){fID.wxVkey=1
}
fID.wxXCkey=1
}
else{oHD.wxVkey=2
var cJD=_v()
_(oHD,cJD)
if(_oz(z,16,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
}
oHD.wxXCkey=1
_(aBD,xGD)
}
else{aBD.wxVkey=2
}
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
o0C.wxXCkey=1
lAD.wxXCkey=1
aBD.wxXCkey=1
_(f5C,c6C)
}
else{f5C.wxVkey=2
var hKD=_n('view')
var oLD=_v()
_(hKD,oLD)
if(_oz(z,17,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,18,e,s,gg)){cMD.wxVkey=1
var bSD=_v()
_(cMD,bSD)
if(_oz(z,19,e,s,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
}
var oND=_v()
_(hKD,oND)
if(_oz(z,20,e,s,gg)){oND.wxVkey=1
var oTD=_v()
_(oND,oTD)
if(_oz(z,21,e,s,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
}
var lOD=_v()
_(hKD,lOD)
if(_oz(z,22,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(hKD,aPD)
if(_oz(z,23,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(hKD,tQD)
if(_oz(z,24,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(hKD,eRD)
if(_oz(z,25,e,s,gg)){eRD.wxVkey=1
}
var xUD=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,28,e,s,gg)){oVD.wxVkey=1
}
var fWD=_n('view')
_rz(z,fWD,'class',29,e,s,gg)
var hYD=_v()
_(fWD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_v()
_(l3D,t5D)
if(_oz(z,32,o2D,c1D,gg)){t5D.wxVkey=1
}
t5D.wxXCkey=1
return l3D
}
hYD.wxXCkey=2
_2z(z,30,oZD,e,s,gg,hYD,'item','index','qualificationImgUrl')
var cXD=_v()
_(fWD,cXD)
if(_oz(z,33,e,s,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
_(xUD,fWD)
oVD.wxXCkey=1
_(hKD,xUD)
var e6D=_mz(z,'view',['class',34,'style',1],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,36,e,s,gg)){b7D.wxVkey=1
}
var o8D=_n('view')
_rz(z,o8D,'class',37,e,s,gg)
var o0D=_v()
_(o8D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_v()
_(oDE,oFE)
if(_oz(z,40,hCE,cBE,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
return oDE
}
o0D.wxXCkey=2
_2z(z,38,fAE,e,s,gg,o0D,'item','index','otherFilesImgUrl')
var x9D=_v()
_(o8D,x9D)
if(_oz(z,41,e,s,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
_(e6D,o8D)
b7D.wxXCkey=1
_(hKD,e6D)
oLD.wxXCkey=1
cMD.wxXCkey=1
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
_(f5C,hKD)
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(b1C,x3C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,42,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
_(r,b1C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'] = [$gwx10_XC_7, './memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'];else __wxAppCode__['memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml'] = $gwx10_XC_7( './memberVerify/pages/unitMemberWrite/unitMemberWrite.wxml' );
	;__wxRoute = "memberVerify/pages/unitMemberWrite/unitMemberWrite";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/unitMemberWrite/unitMemberWrite.js";define("memberVerify/pages/unitMemberWrite/unitMemberWrite.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=getApp(),a=require("../../../utils/request"),i=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)},o=function(e,t){var a=null,i=null;return"idCard"==t?(a=/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,i="法人身份证"):"iphone"==t&&(a=/^1[3456789]\d{9}$/,i="手机号"),!(e&&!a.test(e))||(wx.showToast({title:"请填写正确的"+i,icon:"none",duration:1500}),!1)};Page({data:{memberType:"",unitMemberRoleType:"",region:["省"," 市"," 区"],sexIndex:-1,sexArray:[{value:"1",label:"男"},{value:"2",label:"女"}],memberInfo:{},superiorAssociationIndex:-1,superiorAssociationArray:[],associationLevelIndex:-1,associationLevelArray:[],schoolAttributeIndex:-1,schoolAttributeArray:[],schoolTypeIndex:-1,schoolTypeArray:[],unitInfoStatus:0,unitInfoDisabled:!1,qualificationImgUrl:[],otherFilesImgUrl:[]},onLoad:function(e){var t=this.data.sexArray,a=e.memberType,i=e.unitMemberRoleType;this.setData({otherFilesImgUrl:[],qualificationImgUrl:[]});var o={},r=[],n=[],s="";e.hasOwnProperty("unitInfoStatus")&&(s=e.unitInfoStatus),e.hasOwnProperty("memberInfo")&&(o=JSON.parse(e.memberInfo),this.getSuperiorAssociationList(o.associationLevel)),"{}"!==JSON.stringify(o)&&this.setData({unitInfoDisabled:!0}),o.hasOwnProperty("otherFiles")&&(r=o.otherFiles.split(",")),o.hasOwnProperty("qualification")&&(n=o.qualification.split(","));var l=o,c=l.province,u=void 0===c?"省":c,d=l.city,h=void 0===d?" 市":d,p=l.county,f=void 0===p?" 区":p,m=o.sex,v=void 0===m?"":m,y=(t||[]).findIndex((function(e){return e.value==v}));this.setData({memberInfo:o,qualificationImgUrl:n,otherFilesImgUrl:r,memberType:a,sexIndex:y,region:[u,h,f],unitInfoStatus:s,unitMemberRoleType:i}),this.getSelectList()},clickSubmitCheck:function(){var e=this,r=this.formatType(this.data.unitMemberRoleType),n=this.data.memberInfo;if(i(n.name,"请填写".concat(r))){if("1"==this.data.unitMemberRoleType){if(!i(n.associationLevel,"请填写协会类型"))return;if(!i(n.superiorAssociation,"请填写所属协会"))return;if(!i(n.corporation,"请填写法人姓名"))return;if(!i(n.corporationSex,"请选择法人性别"))return;if(!i(n.corporationPhone,"请填写手机号"))return;if(!i(n.province,"请填写所属地区"))return;if(!o(n.corporationCardNo,"idCard"))return;if(!o(n.corporationPhone,"iphone"))return}else{var s="4"==this.data.unitMemberRoleType?"负责人":"法人";if(!i(n.director,"请填写".concat(s)))return;if("3"==this.data.unitMemberRoleType){if(!i(n.phone,"请填写电话"))return;if(!o(n.phone,"iphone"))return;if(!i(n.postcode,"请填写邮编"))return;if(!i(n.enterpriseType,"请填写企业性质"))return;if(!i(n.province,"请填写所属地区"))return;if(!i(n.address,"请填写详细地址"))return;if(!i(n.intro,"请填写企业概况"))return}if("4"==this.data.unitMemberRoleType){if(!i(n.phone,"请填写电话"))return;if(!o(n.phone,"iphone"))return;if(!i(n.postcode,"请填写邮编"))return;if(!i(n.schoolAttribute,"请填写学校属性"))return;if(!i(n.schoolType,"请填写学校层次"))return;if(!i(n.province,"请填写所属地区"))return;if(!i(n.address,"请填写详细地址"))return;if(!i(n.schoolNumber,"请填写学校人数"))return}if("2"==this.data.unitMemberRoleType||"5"==this.data.unitMemberRoleType){if(!i(n.phone,"请填写电话"))return;if(!o(n.phone,"iphone"))return;if(!i(n.postcode,"请填写邮编"))return;if(!i(n.province,"请填写所属地区"))return;if(!i(n.address,"请填写详细地址"))return;if(!i(n.synopsis,"请填写机构概述"))return;if(!i(n.qualification,"请填写营业执照"))return;if(!i(n.otherFiles,"请上传法人身份证"))return}}var l="",c=this.data.unitMemberRoleType;"1"==c?l="approvalData/saveTeamNewAssociation":"2"==c?l="approvalData/saveTeamTrainOrg":"3"==c?l="approvalData/saveTeamEnterprise":"4"==c?l="approvalData/saveTeamSchool":"5"==c&&(l="approvalData/saveTeamEvaluateOrg"),a.posts(t.globalData.ctaUrl+l,n,(function(t){t.data.success?wx.reLaunch({url:"../submitCheck/submitCheck?memberType="+e.data.memberType}):wx.showToast({title:t.data.msg,icon:"none",duration:1500})}))}},inputValue:function(e){var t=e.currentTarget.id,a=e.detail.value,i=this.data.memberInfo;"fieldName"===t?i.name=a:"fieldAddress"===t?i.address=a:"fieldCorporation"===t?i.corporation=a:"fieldCorporationSex"===t?(i.corporationSex=this.data.sexArray[a].value,this.setData({sexIndex:a})):"fieldAssociationLevel"===t?(i.associationLevel=this.data.associationLevelArray[a].value,this.getSuperiorAssociationList(i.associationLevel),this.setData({associationLevelIndex:a})):"fieldSsuperiorAssociation"===t?(i.superiorAssociation=this.data.superiorAssociationArray[a].name,this.setData({superiorAssociationIndex:a})):"fieldCorporationCardNo"===t?i.corporationCardNo=a:"fieldCorporationPhone"===t?i.corporationPhone=a:"fieldCorporationEmail"===t?i.corporationEmail=a:"fieldRegion"===t?(i.province=a[0],i.city=a[1],i.county=a[2],this.setData({region:e.detail.value})):"corporationCardFront"===t?this.uploader("corporationCardFront"):"corporationCardBack"===t?this.uploader("corporationCardBack"):"fieldDirector"===t?i.director=a:"fieldPhone"===t?i.phone=a:"fieldPostcode"===t?i.postcode=a:"fieldSynopsis"===t?i.synopsis=a:"qualification"===t?this.uploader("qualification"):"fieldEnterpriseType"===t?i.enterpriseType=a:"fieldSchoolAttribute"===t?(i.schoolAttribute=this.data.schoolAttributeArray[a].value,this.setData({schoolAttributeIndex:a})):"fieldSchoolType"===t?(i.schoolType=this.data.schoolTypeArray[a].value,this.setData({schoolTypeIndex:a})):"fieldSchoolNumber"===t?i.schoolNumber=a:"fieldIntro"===t?i.intro=a:"otherFiles"===t&&this.uploader("otherFiles"),this.setData({memberInfo:i})},getSelectList:function(){this.getAssociationLevelList(),this.getSchoolAttributeList(),this.getSchoolTypeList()},getAssociationLevelList:function(){var e=this;a.requestGet(t.globalData.ctaUrl+"dictionary/associationLevelList",{},(function(t){var a=e.data.memberInfo.associationLevel,i=void 0===a?"":a,o=(t.data.data||[]||[]).findIndex((function(e){return e.value==i}));e.setData({associationLevelArray:t.data.data,associationLevelIndex:o})}))},getSuperiorAssociationList:function(e){var i=this,o={associationLevel:e};a.posts(t.globalData.ctaUrl+"teamNewAssociation/associationListByLevel",o,(function(e){var t=i.data.memberInfo.superiorAssociation,a=void 0===t?"":t,o=(e.data.data||[]||[]).findIndex((function(e){return e.name==a}));i.setData({superiorAssociationArray:e.data.data,superiorAssociationIndex:o})}))},getSchoolAttributeList:function(){var e=this;a.requestGet(t.globalData.ctaUrl+"dictionary/schoolTypeList",{},(function(t){var a=e.data.memberInfo.schoolType,i=void 0===a?"":a,o=(t.data.data||[]||[]).findIndex((function(e){return e.value==i}));e.setData({schoolTypeArray:t.data.data,schoolTypeIndex:o})}))},getSchoolTypeList:function(){var e=this;a.requestGet(t.globalData.ctaUrl+"dictionary/schoolLevelList",{},(function(t){var a=e.data.memberInfo.schoolAttribute,i=void 0===a?"":a,o=(t.data.data||[]||[]).findIndex((function(e){return e.value==i}));e.setData({schoolAttributeArray:t.data.data,schoolAttributeIndex:o})}))},deleteQualificationImg:function(e){var t=this,a=this,i=e.currentTarget.dataset.deindex,o=this.data.memberInfo,r=this.data.qualificationImgUrl;r.splice(i,1),a.setData({qualificationImgUrl:r},(function(){var e=t.data.qualificationImgUrl;o.qualification=e.toString(),a.setData({memberInfo:o})}))},deleteOotherFilesImg:function(e){var t=this,a=this,i=e.currentTarget.dataset.deindex,o=this.data.memberInfo,r=this.data.otherFilesImgUrl;r.splice(i,1),a.setData({otherFilesImgUrl:r},(function(){var e=t.data.otherFilesImgUrl;o.otherFiles=e.toString(),a.setData({memberInfo:o})}))},uploader:function(a){var i=this,o=this.data.memberInfo,r=[];"otherFiles"==a?r=this.data.otherFilesImgUrl:"qualification"==a&&(r=this.data.qualificationImgUrl);var n=5;"corporationCardFront"!=a&&"corporationCardBack"!=a||(n=1),r.length>0&&(n-=r.length),wx.chooseImage({count:n,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(n){var s=n.tempFilePaths;wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var l=0;l<n.tempFiles.length;l++)if(n.tempFiles[l].size>25e6)return wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}}),!1;for(var c=0;c<s.length;c++){var u=s[c];wx.uploadFile({url:t.globalData.ctaUrl+"file/uploadFile",filePath:u,name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){var t=JSON.parse(e.data);t.success?("corporationCardFront"==a||"corporationCardBack"==a?o[a]=t.httpUrl:(r.push(t.httpUrl),"otherFiles"==a?i.setData({otherFilesImgUrl:r}):"qualification"==a&&i.setData({qualificationImgUrl:r}),o[a]=r.toString()),i.setData({memberInfo:o})):wx.showToast({title:t.msg,icon:"none",duration:2e3})}})}}})},onShow:function(){},formatType:function(e){var t="";if(e)switch(e){case"1":t="协会名称";break;case"2":t="机构名称";break;case"3":t="企业名称";break;case"4":t="学校名称";break;case"5":t="机构名称";break;default:t=""}return t}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/unitMemberWrite/unitMemberWrite.js'});require("memberVerify/pages/unitMemberWrite/unitMemberWrite.js");