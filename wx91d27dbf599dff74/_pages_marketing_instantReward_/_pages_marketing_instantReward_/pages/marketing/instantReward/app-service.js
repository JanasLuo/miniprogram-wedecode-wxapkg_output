var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/instantReward/components/flotIcon/index',{"component":true,"usingComponents":{"custom-wrapper":"../../taro3/custom-wrapper","comp":"../../taro3/comp"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/instantReward/taro3/comp',{"component":true,"usingComponents":{"comp":"./comp","custom-wrapper":"./custom-wrapper"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/instantReward/taro3/custom-wrapper',{"component":true,"usingComponents":{"comp":"./comp","custom-wrapper":"./custom-wrapper"}});__wxCodeSpace__.addTemplateDependencies("pages/marketing/instantReward/components/flotIcon/index",["pages/marketing/instantReward/taro3/base"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/instantReward/taro3/comp",["pages/marketing/instantReward/taro3/base"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/instantReward/taro3/custom-wrapper",["pages/marketing/instantReward/taro3/base"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68 || [];
function gz$gwx68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_1)return __WXML_GLOBAL__.ops_cached.$gwx68_1
__WXML_GLOBAL__.ops_cached.$gwx68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'taro_tmpl'])
Z([[6],[[7],[3,'root']],[3,'cn']])
Z([3,'sid'])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[1,'']]])
Z([3,'tmpl_0_container'])
Z([3,'tmpl_0_0'])
Z([[6],[[7],[3,'i']],[3,'p0']])
Z([3,'eh'])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[6],[[7],[3,'i']],[3,'cl']])
Z([[6],[[7],[3,'i']],[3,'sid']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[1,'none']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p2']]],[1,50]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p3']]],[1,400]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p4']]],[[2,'!'],[1,1]]]])
Z([[2,'||'],[[6],[[7],[3,'i']],[3,'uid']],[[6],[[7],[3,'i']],[3,'sid']]])
Z([[6],[[7],[3,'i']],[3,'st']])
Z([[6],[[7],[3,'i']],[3,'cn']])
Z(z[2])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[[7],[3,'l']]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'e']],[[5],[[2,'+'],[[7],[3,'cid']],[1,1]]]])
Z([3,'tmpl_0_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p0']]],[[2,'!'],[1,1]]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[[2,'!'],[1,1]]]])
Z([[6],[[7],[3,'i']],[3,'p2']])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p3']]],[1,false]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[1,true]]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p2']]],[[2,'!'],[1,1]]]])
Z(z[77])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p4']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p5']]],[1,false]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p6']]],[1,50]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p7']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p8']]],[1,'#FFF']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p9']]],[1,'black']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p10']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p11']]],[1,45]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p12']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p13']]],[1,false]]])
Z([[6],[[7],[3,'i']],[3,'p14']])
Z([[6],[[7],[3,'i']],[3,'p15']])
Z([[6],[[7],[3,'i']],[3,'p16']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p17']]],[[2,'!'],[1,1]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p18']]],[[2,'!'],[1,1]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p19']]],[[2,'!'],[1,1]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p20']]],[1,true]]])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p21']]],[1,50]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_3'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_5'])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[23])
Z(z[72])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[1,'scaleToFill']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p2']]],[1,false]]])
Z([[6],[[7],[3,'i']],[3,'p3']])
Z(z[24])
Z(z[109])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_8'])
Z(z[4])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,0]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,0]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_1_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[104])
Z(z[17])
Z(z[18])
Z(z[107])
Z(z[77])
Z(z[109])
Z(z[110])
Z(z[23])
Z(z[112])
Z(z[113])
Z(z[114])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[24])
Z(z[128])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,1]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,1]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_2_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[104])
Z(z[17])
Z(z[18])
Z(z[107])
Z(z[77])
Z(z[109])
Z(z[110])
Z(z[23])
Z(z[112])
Z(z[113])
Z(z[114])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[24])
Z(z[128])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,2]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,2]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_3_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[104])
Z(z[17])
Z(z[18])
Z(z[107])
Z(z[77])
Z(z[109])
Z(z[110])
Z(z[23])
Z(z[112])
Z(z[113])
Z(z[114])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[24])
Z(z[128])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,3]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,3]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_4_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,4]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,4]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_5_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,5]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,5]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_6_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,6]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,6]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_7_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,7]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,7]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_8_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,8]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,8]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_9_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,9]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,9]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_10_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,10]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,10]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_11_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,11]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,11]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_12_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,12]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,12]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_13_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,13]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,13]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_14_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,14]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,14]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_15_container'])
Z([[2,'==='],[[6],[[7],[3,'i']],[3,'nn']],[1,'#text']])
Z([[8],'i',[[7],[3,'i']]])
Z([3,'tmpl_0_#text'])
Z([[7],[3,'i']])
Z([[7],[3,'l']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_1);return __WXML_GLOBAL__.ops_cached.$gwx68_1
}
__WXML_GLOBAL__.ops_set.$gwx68=z;
__WXML_GLOBAL__.ops_init.$gwx68=true;
var nv_require=function(){var nnm={"p_./pages/marketing/instantReward/taro3/utils.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/instantReward/taro3/base.wxml']={};
f_['./pages/marketing/instantReward/taro3/base.wxml']['xs'] =f_['./pages/marketing/instantReward/taro3/utils.wxs'] || nv_require("p_./pages/marketing/instantReward/taro3/utils.wxs");
f_['./pages/marketing/instantReward/taro3/base.wxml']['xs']();

f_['./pages/marketing/instantReward/taro3/utils.wxs'] = nv_require("p_./pages/marketing/instantReward/taro3/utils.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_a:(function (nv_l,nv_n,nv_s){var nv_a = ["7","0","19","4","1","12","6","2","50","51","26","21","47","52","53"];var nv_b = ["2","50","51","26","21","47","52","53"];if (nv_a.nv_indexOf(nv_n) === -1){nv_l = 0};if (nv_b.nv_indexOf(nv_n) > -1){var nv_u = nv_s.nv_split(',');var nv_depth = 0;for(var nv_i = 0;nv_i < nv_u.nv_length;nv_i++){if (nv_u[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] === nv_n)nv_depth++;};nv_l = nv_depth};return('tmpl_' + nv_l + '_' + nv_n)}),nv_b:(function (nv_a,nv_b){return(nv_a === undefined ? nv_b:nv_a)}),nv_c:(function (nv_i,nv_prefix){var nv_s = nv_i.nv_focus !== undefined ? 'focus':'blur';return(nv_prefix + nv_i.nv_nn + '_' + nv_s)}),nv_d:(function (nv_i,nv_v){return(nv_i === undefined ? nv_v:nv_i)}),nv_e:(function (nv_n){return('tmpl_' + nv_n + '_container')}),nv_f:(function (nv_l,nv_n){var nv_b = ["2","50","51","26","21","47","52","53"];if (nv_b.nv_indexOf(nv_n) > -1){if (nv_l)nv_l += ',';;nv_l += nv_n};return(nv_l)}),});return nv_module.nv_exports;}

var x=['./pages/marketing/instantReward/taro3/base.wxml'];d_[x[0]]={}
d_[x[0]]["taro_tmpl"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':taro_tmpl'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,4,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,3,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],4,18)
return cF
}
oB.wxXCkey=2
_2z(z,1,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',6,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,28,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,27,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],11,20)
return hG
}
xC.wxXCkey=2
_2z(z,25,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,33,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,32,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],19,20)
return cF
}
oB.wxXCkey=2
_2z(z,30,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,38,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,37,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],27,20)
return cF
}
oB.wxXCkey=2
_2z(z,35,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',40,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,62,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,61,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],35,20)
return hG
}
xC.wxXCkey=2
_2z(z,59,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_2"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,67,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,66,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],43,20)
return cF
}
oB.wxXCkey=2
_2z(z,64,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',69,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,81,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,80,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],51,20)
return hG
}
xC.wxXCkey=2
_2z(z,78,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_47"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',83,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,132,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,131,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],59,20)
return hG
}
xC.wxXCkey=2
_2z(z,129,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_3"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_3'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,137,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,136,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],67,20)
return cF
}
oB.wxXCkey=2
_2z(z,134,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_5"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_5'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['binderror',139,'bindload',1,'bindlongpress',2,'bindtap',3,'bindtouchcancel',4,'bindtouchend',5,'bindtouchmove',6,'bindtouchstart',7,'class',8,'data-sid',9,'id',10,'lazyLoad',11,'mode',12,'showMenuByLongpress',13,'src',14,'style',15,'webp',16],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,159,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,158,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],75,20)
return hG
}
xC.wxXCkey=2
_2z(z,156,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_8"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_8'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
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
d_[x[0]]["tmpl_0_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_0_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,163,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,162,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],85,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',165,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,187,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,186,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],91,20)
return hG
}
xC.wxXCkey=2
_2z(z,184,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,192,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,191,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],99,20)
return cF
}
oB.wxXCkey=2
_2z(z,189,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,197,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,196,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],107,20)
return cF
}
oB.wxXCkey=2
_2z(z,194,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',199,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,221,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,220,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],115,20)
return hG
}
xC.wxXCkey=2
_2z(z,218,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_2"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,226,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,225,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],123,20)
return cF
}
oB.wxXCkey=2
_2z(z,223,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',228,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,240,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,239,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],131,20)
return hG
}
xC.wxXCkey=2
_2z(z,237,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_47"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',242,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,291,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,290,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],139,20)
return hG
}
xC.wxXCkey=2
_2z(z,288,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_1_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,294,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,293,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],145,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',296,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,318,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,317,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],151,20)
return hG
}
xC.wxXCkey=2
_2z(z,315,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,323,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,322,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],159,20)
return cF
}
oB.wxXCkey=2
_2z(z,320,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,328,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,327,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],167,20)
return cF
}
oB.wxXCkey=2
_2z(z,325,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',330,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,352,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,351,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],175,20)
return hG
}
xC.wxXCkey=2
_2z(z,349,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_2"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,357,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,356,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],183,20)
return cF
}
oB.wxXCkey=2
_2z(z,354,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',359,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,371,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,370,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],191,20)
return hG
}
xC.wxXCkey=2
_2z(z,368,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_47"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',373,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,422,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,421,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],199,20)
return hG
}
xC.wxXCkey=2
_2z(z,419,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_2_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,425,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,424,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],205,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',427,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,449,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,448,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],211,20)
return hG
}
xC.wxXCkey=2
_2z(z,446,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,454,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,453,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],219,20)
return cF
}
oB.wxXCkey=2
_2z(z,451,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,459,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,458,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],227,20)
return cF
}
oB.wxXCkey=2
_2z(z,456,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',461,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,483,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,482,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],235,20)
return hG
}
xC.wxXCkey=2
_2z(z,480,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_2"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,488,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,487,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],243,20)
return cF
}
oB.wxXCkey=2
_2z(z,485,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',490,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,502,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,501,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],251,20)
return hG
}
xC.wxXCkey=2
_2z(z,499,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_47"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',504,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,553,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,552,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],259,20)
return hG
}
xC.wxXCkey=2
_2z(z,550,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_3_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,556,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,555,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],265,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_4_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',558,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,580,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,579,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],271,20)
return hG
}
xC.wxXCkey=2
_2z(z,577,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_4_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,585,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,584,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],279,20)
return cF
}
oB.wxXCkey=2
_2z(z,582,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_4_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,590,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,589,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],287,20)
return cF
}
oB.wxXCkey=2
_2z(z,587,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_4_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',592,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,614,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,613,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],295,20)
return hG
}
xC.wxXCkey=2
_2z(z,611,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_2"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_4_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,619,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,618,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],303,20)
return cF
}
oB.wxXCkey=2
_2z(z,616,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_4_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',621,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,633,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,632,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],311,20)
return hG
}
xC.wxXCkey=2
_2z(z,630,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_4_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,636,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,635,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],317,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_5_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',638,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,660,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,659,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],323,20)
return hG
}
xC.wxXCkey=2
_2z(z,657,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_5_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,665,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,664,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],331,20)
return cF
}
oB.wxXCkey=2
_2z(z,662,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_5_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,670,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,669,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],339,20)
return cF
}
oB.wxXCkey=2
_2z(z,667,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_5_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',672,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,694,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,693,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],347,20)
return hG
}
xC.wxXCkey=2
_2z(z,691,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_2"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_5_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,699,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,698,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],355,20)
return cF
}
oB.wxXCkey=2
_2z(z,696,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_5_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',701,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,713,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,712,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],363,20)
return hG
}
xC.wxXCkey=2
_2z(z,710,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_5_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,716,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,715,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],369,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_6_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',718,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,740,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,739,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],375,20)
return hG
}
xC.wxXCkey=2
_2z(z,737,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_6_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,745,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,744,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],383,20)
return cF
}
oB.wxXCkey=2
_2z(z,742,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_6_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,750,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,749,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],391,20)
return cF
}
oB.wxXCkey=2
_2z(z,747,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_6_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',752,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,774,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,773,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],399,20)
return hG
}
xC.wxXCkey=2
_2z(z,771,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_6_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',776,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,788,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,787,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],407,20)
return hG
}
xC.wxXCkey=2
_2z(z,785,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_6_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,791,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,790,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],413,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_7_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',793,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,815,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,814,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],419,20)
return hG
}
xC.wxXCkey=2
_2z(z,812,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_7_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,820,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,819,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],427,20)
return cF
}
oB.wxXCkey=2
_2z(z,817,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_7_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,825,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,824,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],435,20)
return cF
}
oB.wxXCkey=2
_2z(z,822,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_7_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',827,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,849,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,848,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],443,20)
return hG
}
xC.wxXCkey=2
_2z(z,846,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_7_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',851,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,863,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,862,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],451,20)
return hG
}
xC.wxXCkey=2
_2z(z,860,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_7_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,866,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,865,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],457,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_8_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',868,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,890,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,889,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],463,20)
return hG
}
xC.wxXCkey=2
_2z(z,887,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_8_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,895,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,894,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],471,20)
return cF
}
oB.wxXCkey=2
_2z(z,892,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_8_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,900,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,899,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],479,20)
return cF
}
oB.wxXCkey=2
_2z(z,897,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_8_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',902,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,924,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,923,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],487,20)
return hG
}
xC.wxXCkey=2
_2z(z,921,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_8_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',926,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,938,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,937,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],495,20)
return hG
}
xC.wxXCkey=2
_2z(z,935,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_8_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,941,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,940,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],501,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_9_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',943,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,965,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,964,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],507,20)
return hG
}
xC.wxXCkey=2
_2z(z,962,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_9_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,970,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,969,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],515,20)
return cF
}
oB.wxXCkey=2
_2z(z,967,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_9_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,975,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,974,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],523,20)
return cF
}
oB.wxXCkey=2
_2z(z,972,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_9_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',977,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,999,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,998,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],531,20)
return hG
}
xC.wxXCkey=2
_2z(z,996,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_9_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1001,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1013,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1012,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],539,20)
return hG
}
xC.wxXCkey=2
_2z(z,1010,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_9_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1016,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1015,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],545,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_10_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1018,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1040,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1039,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],551,20)
return hG
}
xC.wxXCkey=2
_2z(z,1037,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_10_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1045,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1044,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],559,20)
return cF
}
oB.wxXCkey=2
_2z(z,1042,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_10_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1050,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1049,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],567,20)
return cF
}
oB.wxXCkey=2
_2z(z,1047,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_10_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1052,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1074,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1073,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],575,20)
return hG
}
xC.wxXCkey=2
_2z(z,1071,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_10_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1076,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1088,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1087,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],583,20)
return hG
}
xC.wxXCkey=2
_2z(z,1085,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_10_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1091,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1090,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],589,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_11_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1093,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1115,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1114,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],595,20)
return hG
}
xC.wxXCkey=2
_2z(z,1112,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_11_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1120,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1119,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],603,20)
return cF
}
oB.wxXCkey=2
_2z(z,1117,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_11_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1125,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1124,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],611,20)
return cF
}
oB.wxXCkey=2
_2z(z,1122,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_11_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1127,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1149,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1148,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],619,20)
return hG
}
xC.wxXCkey=2
_2z(z,1146,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_11_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1151,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1163,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1162,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],627,20)
return hG
}
xC.wxXCkey=2
_2z(z,1160,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_11_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1166,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1165,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],633,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_12_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1168,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1190,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1189,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],639,20)
return hG
}
xC.wxXCkey=2
_2z(z,1187,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_12_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1195,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1194,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],647,20)
return cF
}
oB.wxXCkey=2
_2z(z,1192,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_12_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1200,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1199,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],655,20)
return cF
}
oB.wxXCkey=2
_2z(z,1197,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_12_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1202,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1224,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1223,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],663,20)
return hG
}
xC.wxXCkey=2
_2z(z,1221,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_12_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1226,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1238,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1237,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],671,20)
return hG
}
xC.wxXCkey=2
_2z(z,1235,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_12_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1241,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1240,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],677,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_13_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1243,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1265,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1264,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],683,20)
return hG
}
xC.wxXCkey=2
_2z(z,1262,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_13_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1270,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1269,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],691,20)
return cF
}
oB.wxXCkey=2
_2z(z,1267,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_13_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1275,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1274,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],699,20)
return cF
}
oB.wxXCkey=2
_2z(z,1272,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_13_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1277,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1299,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1298,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],707,20)
return hG
}
xC.wxXCkey=2
_2z(z,1296,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_13_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1301,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1313,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1312,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],715,20)
return hG
}
xC.wxXCkey=2
_2z(z,1310,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_13_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1316,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1315,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],721,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_0"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_14_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1318,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1340,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1339,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],727,20)
return hG
}
xC.wxXCkey=2
_2z(z,1337,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_4"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_14_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1345,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1344,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],735,20)
return cF
}
oB.wxXCkey=2
_2z(z,1342,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_1"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_14_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1350,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1349,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],743,20)
return cF
}
oB.wxXCkey=2
_2z(z,1347,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_7"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_14_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1352,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1374,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1373,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],751,20)
return hG
}
xC.wxXCkey=2
_2z(z,1371,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_6"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_14_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1376,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1388,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1387,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],759,20)
return hG
}
xC.wxXCkey=2
_2z(z,1385,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_14_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1391,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1390,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],765,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_15_container"]=function(e,s,r,gg){
var z=gz$gwx68_1()
var b=x[0]+':tmpl_15_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/instantReward/taro3/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1393,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,1395,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,1394,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],770,18)
}
else{oB.wxVkey=2
var hG=_mz(z,'comp',['i',1396,'l',1],[],e,s,gg)
_(oB,hG)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx68_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/instantReward/taro3/base.wxml'] = [$gwx68, './pages/marketing/instantReward/taro3/base.wxml'];else __wxAppCode__['pages/marketing/instantReward/taro3/base.wxml'] = $gwx68( './pages/marketing/instantReward/taro3/base.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/instantReward/taro3/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(e){function r(t){for(var r,o,u=t[0],l=t[1],c=t[2],a=0,y=[];a<u.length;a++)o=u[a],Object.prototype.hasOwnProperty.call(f,o)&&f[o]&&y.push(f[o][0]),f[o]=0;for(r in l)Object.prototype.hasOwnProperty.call(l,r)&&(e[r]=l[r]);for(p&&p(t);y.length;)y.shift()();return i.push.apply(i,c||[]),n()}function n(){for(var t,e=0;e<i.length;e++){for(var r=i[e],n=!0,u=1;u<r.length;u++){var l=r[u];0!==f[l]&&(n=!1)}n&&(i.splice(e--,1),t=o(o.s=r[0]))}return t}function o(t){if(u[t])return u[t].exports;var r=u[t]={i:t,l:!1,exports:{}};return e[t].call(r.exports,r,r.exports,o),r.l=!0,r.exports}var u={},f={runtime:0},i=[];o.m=e,o.c=u,o.d=function(t,e,r){o.o(t,e)||Object.defineProperty(t,e,{enumerable:!0,get:r})},o.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},o.t=function(e,r){if(1&r&&(e=o(e)),8&r)return e;if(4&r&&"object"===(void 0===e?"undefined":t(e))&&e&&e.__esModule)return e;var n=Object.create(null);if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&r&&"string"!=typeof e)for(var u in e)o.d(n,u,function(t){return e[t]}.bind(null,u));return n},o.n=function(t){var e=t&&t.__esModule?function(){return t.default}:function(){return t};return o.d(e,"a",e),e},o.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},o.p="/";var l=wx._instantre=wx._instantre||[],c=l.push.bind(l);l.push=r,l=l.slice();for(var a=0;a<l.length;a++)r(l[a]);var p=c;n()}([]);
},{isPage:false,isComponent:false,currentFile:'pages/marketing/instantReward/taro3/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/instantReward/taro3/taro.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx._instantre=wx._instantre||[]).push([["taro"],{"1ThL":function(e,n,i){Object.defineProperty(n,"__esModule",{value:!0});var o=i("JKY5");Component(o.createRecursiveComponentConfig("custom-wrapper"))},LmZX:function(e,n,i){i.r(n),i.d(n,"components",function(){return o});var o={}},MCVr:function(e,n,i){i.r(n),i.d(n,"noPromiseApis",function(){return o}),i.d(n,"needPromiseApis",function(){return r});var o=new Set(["getDeviceInfo","getWindowInfo"]),r=new Set([])},qGQ9:function(e,n,i){i.r(n);var o=i("JKY5");Component(Object(o.createRecursiveComponentConfig)())},qIJj:function(e,n,i){Object.defineProperty(n,"__esModule",{value:!0});var o=i("0vqp"),r=i("LmZX"),t=i("MCVr"),s=o.defaultReconciler.initNativeApi,c={initNativeApi:function(e){null===s||void 0===s||s(e);var n=e.miniGlobal;o.processApis(e,n,{noPromiseApis:t.noPromiseApis,needPromiseApis:t.needPromiseApis,isOnlyPromisify:!0})}};o.mergeReconciler(c),o.mergeInternalComponents(r.components)}}]);
},{isPage:false,isComponent:false,currentFile:'pages/marketing/instantReward/taro3/taro.js'});$gwx68_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_0 || [];
function gz$gwx68_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_0=true;
var x=['./pages/marketing/instantReward/components/flotIcon/index.wxml','../../taro3/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_0_1()
var xC=e_[x[0]].i
_ai(xC,x[1],e_,x[0],1,1)
var oD=_v()
_(r,oD)
var fE=_oz(z,1,e,s,gg)
var cF=_gd(x[0],fE,e_,d_)
if(cF){
var hG=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[0],2,14)
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/instantReward/components/flotIcon/index.wxml'] = [$gwx68_XC_0, './pages/marketing/instantReward/components/flotIcon/index.wxml'];else __wxAppCode__['pages/marketing/instantReward/components/flotIcon/index.wxml'] = $gwx68_XC_0( './pages/marketing/instantReward/components/flotIcon/index.wxml' );
	;__wxRoute = "pages/marketing/instantReward/components/flotIcon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/instantReward/components/flotIcon/index.js";define("pages/marketing/instantReward/components/flotIcon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};require("../../taro3/runtime"),require("../../taro3/taro"),(wx._instantre=wx._instantre||[]).push([["pages/marketing/instantReward/components/flotIcon/index","comp","custom-wrapper"],{"/NsP":function(e,t,n){function o(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,o)}return n}function a(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?o(Object(n),!0).forEach(function(t){Object(N.a)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):o(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function c(e){if(Array.isArray(e))return e}function i(e,t){var n=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=n){var o,a,c,i,r=[],s=!0,l=!1;try{if(c=(n=n.call(e)).next,0===t){if(Object(n)!==n)return;s=!1}else for(;!(s=(o=c.call(n)).done)&&(r.push(o.value),r.length!==t);s=!0);}catch(e){l=!0,a=e}finally{try{if(!s&&null!=n.return&&(i=n.return(),Object(i)!==i))return}finally{if(l)throw a}}return r}}function r(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,o=new Array(t);n<t;n++)o[n]=e[n];return o}function s(e,t){if(e){if("string"==typeof e)return r(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);return"Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?r(e,t):void 0}}function l(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function d(e,t){return c(e)||i(e,t)||s(e,t)||l()}function u(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function m(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,Object(E.a)(o.key),o)}}function p(e,t,n){return t&&m(e.prototype,t),n&&m(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function _(e){var t,n=null;try{var o=new Promise(function(e,t){n=function(){t("request abort.")}}),a=new Promise(e);t=Promise.race([a,o])}catch(o){var c;t=new Promise(function(t,n){c=n,e(t,n)}),n=function(){c("request abort.")}}return t.abort=n,t}function b(e,t,n){"function"==typeof t&&(n=t);var o={url:e};return"object"===Object(R.a)(t)?Object.assign(o,{data:t},{url:e}):"string"==typeof e?Object.assign(o,{url:e}):Object.assign(o,e),{options:o,cb:n}}function j(e){return function(t,n,o){var a=b(t,n,o).options;return a.method=e,H(a)}}function x(e){if(Array.isArray(e))return r(e)}function g(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}function f(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function w(e){return x(e)||g(e)||s(e)||f()}function h(e,t){var n=t.params.verifyCode||"",o=t.params.color||!0,c={url:de,method:t.method||"GET",data:a(a({functionId:e,t:Date.now()},t.params),pe),verifyCode:n,color:o,channel:"http-direct"};return delete c.data.verifyCode,delete c.data.color,new Promise(function(e,t){Object(le.request)(c).then(function(t){var n=t.body,o=a(a({},n),{},{code:parseInt(n.code),subCode:parseInt(n.subCode)});e(o)}).catch(function(e){t({message:e.message})})})}function v(e){var t=(Object(V.useRouter)()||{params:{}}).params,n=e.visible,o=e.onhide,c=e.propsData;Object(k.useEffect)(function(){n?(g(),f(),z.exposure({ptag:"138567.114.19",eparam:a(a({},c),t)})):(l.current=!1,_.current=!1,p({pageNum:1,pageSize:20,data:[]}),x({pageNum:1,pageSize:20,data:[]}))},[n]);var i=d(Object(k.useState)(1),2),r=i[0],s=i[1],l=Object(k.useRef)(!1),u=d(Object(k.useState)({pageNum:1,pageSize:20,data:[]}),2),m=u[0],p=u[1],_=Object(k.useRef)(!1),b=d(Object(k.useState)({pageNum:1,pageSize:20,data:[]}),2),j=b[0],x=b[1],g=function(){var e={pageNum:m.pageNum,pageSize:m.pageSize};e.pageNum>10||l.current||(l.current=!0,ve(e).then(function(e){var t=e.code,n=e.subCode,o=e.data,a=e.message;0===t&&0===n?o.detailList&&o.detailList.length>0&&(l.current=!1,p({pageNum:o.pageNum+1,pageSize:o.pageSize,data:[].concat(w(m.data),w(o.detailList))})):C.show(a)}))},f=function(){var e={pageNum:j.pageNum,pageSize:j.pageSize};e.pageNum>10||_.current||(_.current=!0,Oe(e).then(function(e){var t=e.code,n=e.subCode,o=e.message,a=e.data;0===t&&0===n?a.rewrdInfoList&&a.rewrdInfoList.length>0&&(_.current=!1,x({pageNum:a.pageNum+1,pageSize:a.pageSize,data:[].concat(w(j.data),w(a.rewrdInfoList))})):C.show(o)}))},h=Object(A.throttle)(function(){s(1),1===m.pageNum&&g(),z.click({ptag:"138567.114.20",eparam:a(a(a({},c),t),{},{tab:1})})},1500),v=Object(A.throttle)(function(){s(2),1===j.pageNum&&f(),z.click({ptag:"138567.114.20",eparam:a(a(a({},c),t),{},{tab:2})})},1500);return Object(re.jsx)(S.View,{catchMove:!0,style:{display:n?"block":"none"},children:Object(re.jsx)(S.View,{className:"".concat(Ne.a.modal,"}"),onClick:function(e){return e.stopPropagation()},children:Object(re.jsxs)(S.View,{className:Ne.a.body,children:[Object(re.jsx)(S.View,{className:Ne.a.close,onClick:function(){o&&o()}}),Object(re.jsx)(S.View,{className:Ne.a.top}),Object(re.jsxs)(S.View,{className:Ne.a.box,children:[Object(re.jsxs)(S.View,{className:"".concat(Ne.a.title," flex-row"),children:[Object(re.jsx)(S.View,{className:"".concat(Ne.a.left," ").concat(1===r?Ne.a.action:""),onClick:h,children:"金币明细"}),Object(re.jsx)(S.View,{className:"".concat(Ne.a.right," ").concat(2===r?Ne.a.action:""),onClick:v,children:"奖品记录"})]}),Object(re.jsxs)(S.ScrollView,{scrollY:!0,className:Ne.a.scrollBox,onScrollToLower:function(){1===r?g():f()},children:[1===r&&Object(re.jsxs)(re.Fragment,{children:[Object(re.jsx)(S.View,{className:Ne.a.list,children:m.data&&m.data.map(function(e,t){return Object(re.jsxs)(S.View,{className:Ne.a.item,children:[Object(re.jsxs)(S.View,{className:Ne.a["item-left"],children:[Object(re.jsx)(S.View,{className:Ne.a["item-title"],children:e.detailName}),Object(re.jsx)(S.View,{className:Ne.a["item-time"],children:e.time})]}),Object(re.jsxs)(S.View,{className:Ne.a["item-right"],children:[e.points>=0&&Object(re.jsxs)(S.View,{className:Ne.a["item-point"],children:["+",e.points]}),e.points<0&&Object(re.jsx)(S.View,{className:Ne.a["item-_point"],children:e.points})]})]},t)})}),Object(re.jsx)(S.View,{className:Ne.a.lower,children:m.data.length||1!==m.pageNum?"仅展示1个月内的最近200条金币明细记录":"暂无金币明细记录"})]}),2===r&&Object(re.jsxs)(re.Fragment,{children:[Object(re.jsx)(S.View,{className:Ne.a.list,children:j.data&&j.data.map(function(e,t){return Object(re.jsxs)(S.View,{className:Ne.a.item,children:[Object(re.jsxs)(S.View,{className:Ne.a["item-left"],children:[Object(re.jsxs)(S.View,{className:Ne.a["item-title"],children:[(e.amount||0)/100,"元",1===e.type&&"现金红包",2===e.type&&"微信提现"]}),Object(re.jsx)(S.View,{className:Ne.a["item-time"],children:e.time})]}),Object(re.jsx)(S.View,{className:Ne.a["item-right"],children:Object(re.jsxs)(S.View,{className:Ne.a["item-btn"],children:[1===e.channel&&"金币兑换获得",2===e.channel&&"签到获得"]})})]},t)})}),Object(re.jsx)(S.View,{className:Ne.a.lower,children:j.data.length||1!==j.pageNum?"仅展示1个月内的最近200条奖品记录":"暂无奖品明细记录"})]})]})]})]})})})}function O(e){var t=ot.parse(JSON.stringify(e)),n=nt.a.AES.encrypt(t,at.key,{iv:at.iv,mode:nt.a.mode.CBC,padding:nt.a.pad.Pkcs7});return encodeURIComponent(n.toString())}n.r(t),n("pM/v"),n("qIJj");var y=n("JKY5"),N=n("rePB"),k=n("cDcd"),T=n.n(k),V=n("3ERX"),I=n.n(V),S=n("3jax"),R=n("U8pU"),E=n("o46R"),C=new(function(){function e(){u(this,e),Object(N.a)(this,"_stack",void 0),this._stack=[]}return p(e,[{key:"_isEmpty",get:function(){return!this._stack.length}},{key:"success",value:function(e){this.show(a(a({title:(null===e||void 0===e?void 0:e.title)||e},e),{},{icon:"success"}))}},{key:"error",value:function(e){this.show(a(a({title:(null===e||void 0===e?void 0:e.title)||e},e),{},{icon:"error"}))}},{key:"show",value:function(e){this._isEmpty||this.hide(),"string"==typeof e?(this._stack.push(e),Object(V.showToast)({title:e,icon:"none",duration:2e3})):"object"===Object(R.a)(e)&&(this._stack.push(e.title),Object(V.showToast)(a({icon:"none",duration:2e3},e)))}},{key:"hide",value:function(){this._isEmpty||(Object(V.hideToast)(),this._stack.pop())}}]),e}()),P=n("Qb6F"),W=n("dbyL"),A=n("Lyzq"),M=n("T+85"),B=n("u1H6"),L=n("VWz9"),U=n.n(L).a.init(),q="W_jdgwxcx_instantReward",F={exposure:function(e){(null===e||void 0===e?void 0:e.ptag)&&console.log("rd埋点曝光----",e),(null===e||void 0===e?void 0:e.ptag)&&B.ReportManager.addPtagExposure(e.ptag,a({},e.eparam))},click:function(e){(null===e||void 0===e?void 0:e.ptag)&&console.log("rd埋点点击----",e),(null===e||void 0===e?void 0:e.ptag)&&M.PtagUtils.addPtag(e.ptag,a({},e.eparam))}},D={exposure:function(e){(null===e||void 0===e?void 0:e.eid)&&console.log("子午线曝光埋点----",e),(null===e||void 0===e?void 0:e.eid)&&U.exposure(a({pageId:q},e))},click:function(e){(null===e||void 0===e?void 0:e.eid)&&console.log("子午线点击埋点----",e),(null===e||void 0===e?void 0:e.eid)&&U.click(a({pageId:q},e))},pv:function(e){console.log("子午线pv埋点----",e),U.pv(a({pageId:q},e))}},z={exposure:function(e){D.exposure(e),F.exposure(e)},click:function(e){D.click(e),F.click(e)},pv:function(e){D.pv(e)}},G=n("VcOE"),H=function(e){var t=(Object(V.getStorageSync)("cookies")||{})._data,n=[];t&&Object.keys(t).forEach(function(e){var o=t[e].value||"";o&&n.push("".concat(e,"=").concat(encodeURIComponent(o)))}),null!==e&&void 0!==e&&e.header||(e.header={});var o=a({Cookie:n.join(";"),"content-type":"application/json"},e.header),c=a(a({method:"POST",timeout:6e4,dataType:"json",credentials:"include"},e),{},{header:o});return _(function(e,t){I.a.request(c).then(function(n){var o=n.data,a=void 0===o?{}:o,c=n.statusCode;200===(void 0===c?-1:c)?e(a):t({code:"-1",response:n,message:"网络异常，请稍后再试~"})}).catch(function(e){t({code:"-1",response:e,message:"网络异常，请稍后再试~"})})})};H.get=j("GET"),H.post=j("POST"),H.put=j("PUT"),H.del=j("DELETE");var J,X=H,Y=function(e){return!!Q(e)||e&&!Object.keys(e).length},Q=function(e){return null==e},Z=Object(V.getEnv)()===V.ENV_TYPE.WEAPP?G.umpBiz:function(e){try{return X({url:"https://wq.jd.com/webmonitor/collect/biz.json",data:{contents:[null===e||void 0===e?void 0:e.bizid,null===e||void 0===e?void 0:e.operation,null===e||void 0===e?void 0:e.result,(null===e||void 0===e?void 0:e.source)||0,encodeURIComponent(String(e.message).replace(/,/g," "))].join("|")},jsonp:!0}).then(function(t){return console.log("umpReport",t,e.message),t})}catch(e){return Promise.resolve(e)}},K=function(e,t,n){Z({result:t,message:n,operation:e,bizid:1957})},$=n("0SAf"),ee=n.n($),te=function(){if(J)return Promise.resolve(J);var e=+new Date;return ee.a.$.request.get({url:"".concat("https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/3a913851-b06a-4fb6-b9e6-94cf07300e36.json","?_t=").concat(e)}).then(function(e){var t=e.body;return J=t,t})},ne=function(e){var t,n;return((null===(t=J)||void 0===t||null===(n=t.sourceObj)||void 0===n?void 0:n.videoList)||[]).includes(e)},oe=function(e){var t,n;return((null===(t=J)||void 0===t||null===(n=t.sourceObj)||void 0===n?void 0:n.gameList)||[]).includes(e)},ae=n("fRHZ"),ce=n("zNfc"),ie=n.n(ce),re=n("F5FC"),se=function(e){var t=e.children,n=e.hideModal,o=function(e){n&&n(),e.stopPropagation()};return Object(re.jsx)(re.Fragment,{children:Object(re.jsx)(S.View,{className:ie.a.container_modal,children:Object(re.jsxs)(S.View,{className:ie.a.container_modal_content,children:[Object(re.jsx)(S.View,{className:ie.a.container_modal_close,children:Object(re.jsx)(S.View,{className:ie.a.container_modal_close_icon,onClick:function(e){return o(e)}})}),Object(re.jsx)(S.View,{className:"".concat(ie.a.container_modal_content_body," ").concat(e.className),children:t})]})})})},le=(n("b6xB"),n("NGlB")),de="develop"===ee.a.getAccountInfoSync().miniProgram.envVersion?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",ue=Object(V.getApp)()||{},me=ue.systemInfo||{},pe={appid:"hot_channel",loginType:"11",clientType:"wxapp",client:"ios"==me.platform?"apple":"android",clientVersion:ue.version||"",build:"",osVersion:me.system||"",screen:me.screenWidth+"*"+me.screenHeight||"",networkType:ue.networkType||"",d_brand:me.brand||"",d_model:me.model||"",d_name:"",lang:me.language||""},_e=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return h(e,{method:"POST",params:{verifyCode:"60d61",body:JSON.stringify(a({},t))}})},be=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return h(e,{method:"POST",params:{body:JSON.stringify(a({},t))}})},je=function(e){return be("miniTask_withdrawList",e)},xe=function(e){return e.ERROR="error",e.UNLOGIN="unlogin",e.NORECORD="norecord",e.NORMAL="normal",e}(xe||{}),ge=function(e){var t=(Object(V.useRouter)()||{}).params,n=void 0===t?{}:t,o=e.hideModal,a=e.source,c=void 0===a?"video":a,i=e.path,r=d(Object(k.useState)(1),2),s=r[0],l=r[1],u=d(Object(k.useState)(""),2),m=u[0],p=u[1],_=d(Object(k.useState)(!1),2),b=_[0],j=_[1],x=d(Object(k.useState)([]),2),g=x[0],f=x[1],h=d(Object(k.useState)(xe.NORMAL),2),v=h[0],O=h[1],y=d(Object(k.useState)(!1),2),N=y[0],T=y[1],I=Object(k.useRef)(0);Object(k.useEffect)(function(){R()},[]);var R=function(){b||N||(j(!0),je({pageSize:20,pageNum:s,source:c,type:2,channel:3}).then(function(e){if(j(!1),0===e.code){if(102===e.subCode)return O(xe.UNLOGIN),0===I.current&&z.exposure({ptag:"138567.114.11",eid:"W_jdgwxcx_instantReward_tixianjiluExpo",eparam:{source:n.source,pinstatus:0,page:n.page,path:i,content:2}}),void I.current++;if(0===e.subCode)return p(e.data.nickName),f([].concat(w(g),w(e.data.rewrdInfoList))),l(s+1),T(20!==e.data.rewrdInfoList.length),0===I.current&&z.exposure({ptag:"138567.114.11",eid:"W_jdgwxcx_instantReward_tixianjiluExpo",eparam:{source:n.source,pinstatus:1,page:n.page,path:i,content:e.data.rewrdInfoList.length?1:0}}),void I.current++}throw Error("异常了")}).catch(function(){j(!1),g.length?T(!0):O(xe.ERROR),0===I.current&&z.exposure({ptag:"138567.114.11",eid:"W_jdgwxcx_instantReward_tixianjiluExpo",eparam:{source:n.source,pinstatus:null,page:n.page,path:i,content:2}}),I.current++}))},E=Object(A.debounce)(function(e){R()},200),C=Object(A.debounce)(function(){var e=v==xe.UNLOGIN?0:1;z.click({ptag:"138567.114.12",eid:"W_jdgwxcx_instantReward_tixianjilu",eparam:{source:n.source,pinstatus:e,page:n.page,path:i}}),o&&o()},200),P=Object(A.debounce)(function(){R()},200),W=Object(A.debounce)(function(){var e=v==xe.UNLOGIN?0:1;z.click({ptag:"138567.114.12",eid:"W_jdgwxcx_instantReward_tixianjilu",eparam:{source:n.source,pinstatus:e,page:n.page,path:i}}),Object(ae.login)({mode:"silent",isIgnoreCookie:!0,loginType:11}).then(function(){R()}).catch(function(){return console.log("登录失败")})},200);return Object(re.jsx)(se,{hideModal:o,children:Object(re.jsxs)(S.View,{className:"containter_record",children:[Object(re.jsx)(S.View,{className:"container_record_header",children:"微信打款记录"}),Object(re.jsx)(S.View,{className:"container_record_body",children:v===xe.UNLOGIN?Object(re.jsxs)(S.View,{className:"container_record_body_nologin",children:[Object(re.jsx)(S.View,{className:"nologin_img"}),Object(re.jsx)(S.View,{className:"nologin_info",children:"您还没有微信打款记录哦"}),Object(re.jsx)(S.View,{className:"nologin_btn",onClick:W,children:"去登录"})]}):v===xe.ERROR?Object(re.jsxs)(S.View,{className:"container_record_body_nologin",children:[Object(re.jsx)(S.View,{className:"nologin_img"}),Object(re.jsx)(S.View,{className:"nologin_info",children:"网络开小差啦，快点重新连接吧"}),Object(re.jsx)(S.View,{className:"nologin_btn",onClick:P,children:"重新连接"})]}):0===g.length?Object(re.jsxs)(S.View,{className:"container_record_body_nologin",children:[Object(re.jsx)(S.View,{className:"nologin_img"}),Object(re.jsx)(S.View,{className:"nologin_info",children:"您还没有微信打款记录哦"}),Object(re.jsx)(S.View,{className:"nologin_btn",onClick:C,children:"去领微信零钱"})]}):Object(re.jsx)(S.ScrollView,{className:"container_record_body_scroll",scrollY:!0,scrollWithAnimation:!0,scrollTop:0,lowerThreshold:50,onScroll:E,children:Object(re.jsxs)(S.View,{className:"container_record_body_content",children:[g.map(function(e,t){return Object(re.jsxs)(S.View,{className:"record_item",children:[Object(re.jsxs)(S.View,{className:"record_title",children:[Object(re.jsx)(S.View,{className:"record_title_left",children:2===e.type?"看视频领现金":1===e.type?"玩游戏领现金":""}),Object(re.jsx)(S.View,{className:"record_title_right",children:e.time})]}),Object(re.jsx)(S.View,{className:"record_line"}),Object(re.jsxs)(S.View,{className:"record_body",children:[Object(re.jsxs)(S.View,{className:"record_body_info",children:[Object(re.jsx)(S.View,{className:"record_body_count_title",children:"收款金额"}),Object(re.jsx)(S.View,{className:"record_body_count_info",children:"¥"+e.amount===void 0?"--元":e.amount})]}),Object(re.jsxs)(S.View,{className:"record_body_user_status",children:[Object(re.jsx)(S.View,{className:"record_body_user_title",children:"收款账户"}),Object(re.jsxs)(S.View,{className:"record_body_user_info",children:[Object(re.jsx)(S.View,{className:"record_body_user_info_icon"}),Object(re.jsxs)(S.View,{className:"record_body_user_info_info",children:[void 0!==m?m:"京东用户"," - 微信零钱"]})]})]}),Object(re.jsxs)(S.View,{className:"record_body_user_status",children:[Object(re.jsx)(S.View,{className:"record_body_user_title",children:"打款状态"}),Object(re.jsx)(S.View,{className:"record_body_user_info",children:1===e.state?"已打款":2===e.state?"打款中，预计2-3个工作日内到账":""})]})]})]},t)}),!N&&Object(re.jsx)(S.View,{className:"rcd-feeds-loading",children:Object(re.jsx)(S.View,{className:"rcd-feeds-icon"})}),N&&Object(re.jsx)(S.View,{className:"no_more",children:"没有更多数据了"})]})})})]})})},fe=(n("FBCN"),function(e){return _e("miniTask_pointExchangeTaskList",e)}),we=function(){return be("miniTask_totalPoint")},he=(n("tC9I"),T.a.memo(function(e){var t=(Object(V.useRouter)()||{params:{}}).params,n=e.item,o=e.propsData,c=Object(k.useRef)(!1);c.current||(c.current=!0,z.exposure({ptag:"138567.114.14",eid:"W_jdgwxcx_instantReward_taskExpo",eparam:a(a(a({},o),t),{},{taskid:n.encryptAssignmentId})})),Object(k.useEffect)(function(){var e=I.a.getCurrentInstance().page,i=I.a.createIntersectionObserver(e,{observeAll:!0});return console.log(i),I.a.nextTick(function(){i.relativeToViewport().observe("#_".concat(n.encryptAssignmentId),function(e){c.current||(c.current=!0,z.exposure({ptag:"138567.114.14",eid:"W_jdgwxcx_instantReward_taskExpo",eparam:a(a(a({},o),t),{},{taskid:n.encryptAssignmentId})}),n.type)})}),function(){i.disconnect()}},[]);var i=Object(A.throttle)(function(){5===n.type?e.showListModal(a(a({},n),{},{rewardName:""})):e.showListModal(n),z.click({ptag:"138567.114.15",eid:"W_jdgwxcx_instantReward_task",eparam:a(a(a({},o),t),{},{taskid:n.encryptAssignmentId})})},1500),r=Object(A.throttle)(function(){n.type},1500);return Object(re.jsxs)(S.View,{className:"item ".concat(5===n.type?"weixin":""),id:"_".concat(n.encryptAssignmentId),children:[Object(re.jsx)(S.View,{className:"amount",style:{backgroundImage:"url('".concat(n.rewardImg,"')")},children:Object(re.jsxs)(S.View,{className:"money",children:[Object(re.jsx)(S.Text,{children:"¥"}),n.discount]})}),Object(re.jsxs)(S.View,{className:"content",children:[Object(re.jsx)(S.View,{className:"title",children:n.rewardName}),Object(re.jsxs)(S.View,{className:"info",children:[Object(re.jsxs)(S.View,{className:"detail",children:[Object(re.jsx)(S.View,{className:"desc",children:n.rewardDesc}),!!n.point&&Object(re.jsxs)(S.View,{className:"cost",children:[n.point,"金币"]})]}),0===n.status&&Object(re.jsx)(S.View,{className:"button",onClick:i}),0!==n.status&&Object(re.jsx)(S.View,{className:"button2",onClick:r})]})]}),!!n.firstSignFlag&&Object(re.jsx)(S.View,{className:"first",children:n.rewardTag})]})})),ve=function(e){return be("miniTask_pointList",e)},Oe=function(e){return be("miniTask_rewardList",e)},ye=n("tqCg"),Ne=n.n(ye),ke=n("J3Ge");n("6Qa+");var Te=function(e){var t=e.onClose,n=e.children,o=e.maskStyle,c=e.visible,i=void 0!==c&&c,r=e.isCloseHide,s=void 0!==r&&r,l=e.needAnimation,d=void 0===l||l,u=e.closeIcon,m=void 0===u?{position:{},width:64,height:64,url:"https://img13.360buyimg.com/imagetools/jfs/t1/175910/32/24265/982/61d55c8aE031b0b6a/22681b4ba4c25144.png"}:u,p=a({},m.position);return Y(p)&&(p={bottom:"12%"}),Object(re.jsx)(S.View,{catchMove:!0,style:{display:i?"block":"none"},children:Object(re.jsxs)(S.View,{className:"modal modal-flex",children:[Object(re.jsx)(S.View,{style:o,className:"modal-body modal-flex ".concat(d&&"modal-show"),onClick:function(e){return e.stopPropagation()},children:n}),Object(re.jsx)(S.View,{style:a({display:s?"none":"block"},p),className:"modal-close-box modal-flex",onClick:function(e){"function"==typeof t&&t(),e.stopPropagation()},children:Object(re.jsx)(S.View,{style:{width:I.a.pxTransform(m.width),height:I.a.pxTransform(m.height),backgroundImage:"url(".concat(m.url,")")},className:"modal-close"})})]})})},Ve={TEXT:{RMB:"¥",RMBPrice:"--",HbRewardOkBtn:"立即兑换",HbRewardChannleBtn:"已兑完",HbExchangeModalTitle:"确认兑换红包吗",HbExchangeModalOkBtn:"马上兑换",HbSuccessModalTitle:"恭喜获得现金红包",HbSuccessModalDesc:"已放入您的京东账户",HbSuccessModalOkBtn:"我知道了",WxRewardOkBtn:"立即提现",WxRewardChannleBtn:"已兑完",WxExchangeModalTitle:"确认提现到微信零钱吗",WxExchangeModalOkBtn:"马上提现",WxSuccessModalDesc:"预计2~3个工作日内到账",WxSuccessModalOkBtn:"我知道了",ErrorPageBtnText:"去首页逛逛",ErrorPageJumpUrl:"/pages/index/index"},IMAGE:{HbRewardImg:"https://img14.360buyimg.com/imagetools/jfs/t1/27420/9/18833/5503/62e78653Ecca5559e/ceb20762be43423f.png",HbExchangeModalImg:"https://img14.360buyimg.com/imagetools/jfs/t1/27420/9/18833/5503/62e78653Ecca5559e/ceb20762be43423f.png",HbSuccessModalImg:"https://img14.360buyimg.com/imagetools/jfs/t1/27420/9/18833/5503/62e78653Ecca5559e/ceb20762be43423f.png",WxRewardImg:"https://img14.360buyimg.com/imagetools/jfs/t1/102033/38/31802/4369/62e78652Ef5707328/a388c2b7f0c30fe4.png",WxExchangeModalImg:"https://img14.360buyimg.com/imagetools/jfs/t1/102033/38/31802/4369/62e78652Ef5707328/a388c2b7f0c30fe4.png",WxSuccessModalImg:"https://img14.360buyimg.com/imagetools/jfs/t1/54253/27/20635/7281/62e9e95eEc3efa834/089e5723fe40966a.png",ErrorRewardImg:"https://img13.360buyimg.com/imagetools/jfs/t1/132903/28/27553/95790/6368b41bEeb33414b/45246af17e3836fd.png"}},Ie=null,Se=function(){return new Promise(function(e){try{Ie||(Ie=n("0SAf")),Ie.default.login({success:function(t){e(t.code)},fail:function(t){e("")}})}catch(t){e("")}})},Re=function(e){return _e("miniTask_withDraw",e)},Ee=function(e){return _e("miniTask_pointExchange",e)},Ce=(n("J4Fq"),{default:"https://img11.360buyimg.com/imagetools/jfs/t1/121592/22/29904/14321/62e7a2bcEbc5326af/3772525129b10da6.png",success:"https://img12.360buyimg.com/imagetools/jfs/t1/183660/16/27548/19775/62e7a990Ef441fed1/9601f562c955cc43.png",lucky:"https://img11.360buyimg.com/imagetools/jfs/t1/157819/37/29099/20181/62e7a2bcE5ab5ee70/f1c49dcf649f5043.png",moreCoin:"https://img10.360buyimg.com/imagetools/jfs/t1/26690/28/19216/35085/62fa44aaE9f482182/9a83382b414c3dd7.png"}),Pe="entry_task-page-components-infomodal",We=function(e){var t=(Object(V.useRouter)()||{params:{}}).params,n=e.propsData,o=void 0===n?{}:n,c=d(Object(k.useState)(e.item),2),i=c[0],r=c[1],s=i.topIcon,l=void 0===s?"default":s,u=i.modalType,m=void 0===u?"hb":u,p=i.visible,_=void 0!==p&&p,b=i.title,j=void 0===b?"":b,x=i.desc,g=void 0===x?"":x,f=i.rewardImg,w=void 0===f?"":f,h=i.discount,v=void 0===h?"":h,O=i.point,y=void 0===O?"":O,N=i.avatarUrl,T=void 0===N?"":N,I=i.nickname,R=void 0===I?"":I,E=i.cancelText,P=i.okText,W=i.onShow,M=i.onClose,B=i.onCancel,L=i.onOk,U=i.goToUrl,q=void 0===U?"":U,F=i.guideTxt,D=void 0===F?"":F,G=i.onGuide;Object(k.useEffect)(function(){e.item.visible&&(5==e.item.type?Q(e.item):K(e.item))},[e.item]),Object(k.useEffect)(function(){_&&W&&W()},[_]);var H=Object(A.throttle)(function(){r({visible:!1}),e.reload(),M&&M()},1500),J=Object(A.throttle)(function(){L&&L()},1500),X=Object(A.throttle)(function(){r({visible:!1}),B&&B()},1500),Y=Object(A.throttle)(function(){G&&G(),Object(ke.a)(q)},1500),Q=function(e){var t;r({visible:!0,topIcon:e.icon,modalType:"wx",title:e.rewardName||Ve.TEXT.WxExchangeModalTitle,rewardImg:e.rewardImg||Ve.IMAGE.WxExchangeModalImg,discount:null!==(t=e.discount)&&void 0!==t?t:Ve.TEXT.RMBPrice,point:e.point,okText:Ve.TEXT.WxExchangeModalOkBtn,onShow:function(){},onOk:function(){Z(e)}})},Z=function(n){r({visible:!1}),Se().then(function(c){Re({encryptAssignmentId:n.encryptAssignmentId,amount:String(n.discount),wxCode:c,source:o.source}).then(function(n){var c,i=n.code,s=n.subCode,l=n.message,d=n.data,u=void 0===d?{}:d;0===i&&0===s?r({visible:!0,topIcon:"success",modalType:"wxsuccess",discount:null!==(c=u.amount)&&void 0!==c?c:Ve.TEXT.RMBPrice,desc:Ve.TEXT.WxSuccessModalDesc,avatarUrl:u.headImg,nickname:u.nickName,okText:u.buttonTxt,goToUrl:u.pagePath,guideTxt:u.taskGuide,onShow:function(){z.exposure({ptag:"138567.114.21",eid:"W_jdgwxcx_instantReward_succeedExpo",eparam:a(a(a({},o),t),{},{award:1,pop_type:1})})},onOk:function(){e.reload(),r({visible:!1}),z.click({ptag:"138567.114.22",eid:"W_jdgwxcx_instantReward_succeed",eparam:a(a(a({},o),t),{},{award:1,pop_type:1})})},onGuide:function(){z.click({ptag:"138567.114.23",eid:"W_jdgwxcx_instantReward_rwtx",eparam:a(a(a({},o),t),{},{award:1,jump_type:1})})}}):u&&null!==u&&void 0!==u&&u.pagePath&&null!==u&&void 0!==u&&u.taskGuide?r({visible:!0,modalType:"wx",title:l,rewardImg:Ve.IMAGE.ErrorRewardImg,goToUrl:u.pagePath,guideTxt:u.taskGuide,okText:Ve.TEXT.WxSuccessModalOkBtn,onShow:function(){z.exposure({ptag:"138567.114.21",eid:"W_jdgwxcx_instantReward_succeedExpo",eparam:a(a(a({},o),t),{},{award:1,pop_type:2})})},onOk:function(){r({visible:!1}),z.click({ptag:"138567.114.22",eid:"W_jdgwxcx_instantReward_succeed",eparam:a(a(a({},o),t),{},{award:1,pop_type:2})})},onGuide:function(){z.click({ptag:"138567.114.23",eid:"W_jdgwxcx_instantReward_rwtx",eparam:a(a(a({},o),t),{},{award:1,jump_type:2})})}}):C.show(l)})})},K=function(e){var t;r({visible:!0,modalType:"hb",title:e.rewardName?"确认兑换".concat(e.rewardName,"吗"):Ve.TEXT.HbExchangeModalTitle,rewardImg:e.rewardImg||Ve.IMAGE.HbExchangeModalImg,discount:null!==(t=e.discount)&&void 0!==t?t:Ve.TEXT.RMBPrice,point:e.point,okText:Ve.TEXT.HbExchangeModalOkBtn,onShow:function(){},onOk:function(){$(e)}})},$=function(n){r({visible:!1}),Ee({encryptAssignmentId:n.encryptAssignmentId,source:o.source}).then(function(n){var c,i=n.code,s=n.subCode,l=n.message,d=n.data,u=void 0===d?{}:d;0===i&&0===s?r({visible:!0,modalType:"hb",title:Ve.TEXT.HbSuccessModalTitle,rewardImg:u.rewardImg||Ve.IMAGE.HbSuccessModalImg,discount:null!==(c=u.discount)&&void 0!==c?c:Ve.TEXT.RMBPrice,desc:Ve.TEXT.HbSuccessModalDesc,okText:u.buttonTxt,goToUrl:u.pagePath,guideTxt:u.taskGuide,onShow:function(){z.exposure({ptag:"138567.114.21",eid:"W_jdgwxcx_instantReward_succeedExpo",eparam:a(a(a({},o),t),{},{award:2,pop_type:1})})},onOk:function(){e.reload(),r({visible:!1}),z.click({ptag:"138567.114.22",eid:"W_jdgwxcx_instantReward_succeed",eparam:a(a(a({},o),t),{},{award:2,pop_type:1})})},onGuide:function(){z.click({ptag:"138567.114.23",eid:"W_jdgwxcx_instantReward_rwtx",eparam:a(a(a({},o),t),{},{award:2,jump_type:1})})}}):u&&null!==u&&void 0!==u&&u.pagePath&&null!==u&&void 0!==u&&u.taskGuide?r({visible:!0,modalType:"hb",title:l,rewardImg:Ve.IMAGE.ErrorRewardImg,goToUrl:u.pagePath,guideTxt:u.taskGuide,okText:Ve.TEXT.HbSuccessModalOkBtn,onShow:function(){z.exposure({ptag:"138567.114.21",eid:"W_jdgwxcx_instantReward_succeedExpo",eparam:a(a(a({},o),t),{},{award:2,pop_type:2})})},onOk:function(){r({visible:!1}),z.click({ptag:"138567.114.22",eid:"W_jdgwxcx_instantReward_succeed",eparam:a(a(a({},o),t),{},{award:2,pop_type:2})})},onGuide:function(){z.click({ptag:"138567.114.23",eid:"W_jdgwxcx_instantReward_rwtx",eparam:a(a(a({},o),t),{},{award:2,jump_type:2})})}}):C.show(l)})},ee=function(){return Object(re.jsxs)(S.View,{className:"".concat(Pe,"-box bgcontain ").concat(m),children:[Object(re.jsx)(S.View,{className:"".concat(Pe,"-box-title"),children:Object(re.jsx)(S.Text,{className:"text",children:j})}),Object(re.jsx)(S.View,{className:"".concat(Pe,"-box-amount bgcontain"),style:w?{backgroundImage:"url(".concat(w,")")}:{},children:v&&Object(re.jsxs)(S.View,{className:"price",children:[Object(re.jsx)(S.Text,{className:"unit",children:"¥"}),Object(re.jsx)(S.Text,{className:"text",children:v})]})}),Object(re.jsxs)(S.View,{className:"".concat(Pe,"-box-desc flex-row"),children:[y&&Object(re.jsxs)(re.Fragment,{children:[Object(re.jsx)(S.View,{className:"icon"}),Object(re.jsxs)(S.Text,{className:"text",children:["需消耗",y,"金币"]})]}),g&&Object(re.jsx)(S.Text,{className:"text",children:g})]}),E?Object(re.jsx)(re.Fragment,{children:Object(re.jsxs)(S.View,{className:"".concat(Pe,"-box-btns flex-row"),children:[Object(re.jsx)(S.Text,{className:"cancel bgcontain",onClick:X,children:E}),Object(re.jsx)(S.Text,{className:"ok bgcontain",onClick:J,children:P})]})}):Object(re.jsx)(re.Fragment,{children:Object(re.jsx)(S.View,{className:"".concat(Pe,"-box-btn"),onClick:J,children:Object(re.jsx)(S.Text,{className:"text",children:P})})})]})},te=function(){return Object(re.jsxs)(S.View,{className:"".concat(Pe,"-wxs bgcontain"),children:[Object(re.jsxs)(S.View,{className:"".concat(Pe,"-wxs-top"),children:[Object(re.jsx)(S.View,{className:"".concat(Pe,"-wxs-top-title bgcontain")}),Object(re.jsxs)(S.View,{className:"".concat(Pe,"-wxs-top-amount"),children:[Object(re.jsx)(S.Text,{className:"unit",children:"¥"}),Object(re.jsx)(S.Text,{className:"price",children:v})]}),Object(re.jsx)(S.View,{className:"".concat(Pe,"-wxs-top-desc "),children:g})]}),Object(re.jsxs)(S.View,{className:"".concat(Pe,"-wxs-list flex-column"),children:[Object(re.jsxs)(S.View,{className:"".concat(Pe,"-wxs-list-item"),children:[Object(re.jsx)(S.View,{className:"".concat(Pe,"-wxs-list-item-left"),children:"打款账户"}),Object(re.jsxs)(S.View,{className:"".concat(Pe,"-wxs-list-item-right flex-row"),children:[T&&Object(re.jsx)(S.Image,{className:"img",src:T}),Object(re.jsx)(S.Text,{children:R})]})]}),Object(re.jsxs)(S.View,{className:"".concat(Pe,"-wxs-list-item"),children:[Object(re.jsx)(S.View,{className:"".concat(Pe,"-wxs-list-item-left"),children:"打款渠道"}),Object(re.jsx)(S.View,{className:"".concat(Pe,"-wxs-list-item-right"),children:"微信零钱"})]})]}),Object(re.jsx)(S.View,{className:"".concat(Pe,"-wxs-btn"),onClick:J,children:Object(re.jsx)(S.Text,{className:"text",children:P})})]})};return Object(k.useMemo)(function(){return Object(re.jsx)(Te,{visible:_,isCloseHide:!0,children:Object(re.jsxs)(S.View,{className:"".concat(Pe," bgcontain"),children:[Object(re.jsx)(S.View,{className:"".concat(Pe,"-close"),onClick:H}),Object(re.jsx)(S.View,{className:"".concat(Pe,"-top"),style:Ce[l]?{backgroundImage:"url(".concat(Ce[l],")")}:{}}),"hb"===m&&Object(re.jsx)(ee,{}),"wx"===m&&Object(re.jsx)(ee,{}),"wxsuccess"===m&&Object(re.jsx)(te,{}),D&&Object(re.jsx)(S.View,{className:"wdmbox-bottom",onClick:Y,children:Object(re.jsx)(S.Text,{children:D})})]})})},[i])},Ae=function(e){return e.ERROR="error",e.UNLOGIN="unlogin",e.NORMAL="normal",e}(Ae||{}),Me=function(e){var t=(Object(V.useRouter)()||{params:{}}).params,n=e.showDModal,o=e.source,c=e.path,i=e.hideModal,r=d(Object(k.useState)(!1),2),s=r[0],l=r[1],u=d(Object(k.useState)([]),2),m=u[0],p=u[1],_=d(Object(k.useState)(Ae.NORMAL),2),b=_[0],j=_[1],x=d(Object(k.useState)(0),2),g=x[0],f=x[1],w=d(Object(k.useState)({}),2),h=w[0],O=w[1],y=d(Object(k.useState)(!1),2),N=y[0],T=y[1];Object(k.useEffect)(function(){n&&(I(),z.exposure({ptag:"138567.114.17",eid:"W_jdgwxcx_instantReward_jinbiExpo",eparam:a({source:o,path:c},t)}))},[n]);var I=function(){s||(l(!0),Promise.all([fe({source:o}),we()]).then(function(e){if(l(!1),0==e[0].code){if(102==e[0].subCode)return void j(Ae.UNLOGIN);if(0===e[0].subCode)return p(e[0].data),void f(e[1].data)}throw Error("异常了")}).catch(function(){l(!1),m.length||j(Ae.ERROR)}))},R=Object(A.debounce)(function(){I()},200),E=Object(A.debounce)(function(){Object(ae.login)({mode:"silent",isIgnoreCookie:!0,loginType:11}).then(function(){I()}).catch(function(){return console.log("登录失败")})},200),C=function(e){O(a(a({},e),{},{visible:!0,source:o}))};return Object(re.jsxs)(re.Fragment,{children:[n&&Object(re.jsx)(se,{hideModal:function(){i&&i()},className:"cnt-modal",children:b===Ae.UNLOGIN?Object(re.jsxs)(S.View,{className:"container_record_body_nologin",children:[Object(re.jsx)(S.View,{className:"nologin_img"}),Object(re.jsx)(S.View,{className:"nologin_info",children:"您还未登录哦，登录后查看福利"}),Object(re.jsx)(S.View,{className:"nologin_btn",onClick:E,children:"去登录"})]}):b===Ae.ERROR?Object(re.jsxs)(S.View,{className:"container_record_body_nologin",children:[Object(re.jsx)(S.View,{className:"nologin_img"}),Object(re.jsx)(S.View,{className:"nologin_info",children:"网络开小差啦，快点重新连接吧"}),Object(re.jsx)(S.View,{className:"nologin_btn",onClick:R,children:"重新连接"})]}):Object(re.jsxs)(S.View,{className:"cnt-modal-cnt",children:[Object(re.jsx)(S.View,{className:"cnt-modal-rule",onClick:function(){Object(W.goto)("https://pro.m.jd.com/mini/active/3gfH32jeGX4U4CgwSarR26kbSTDX/index.html?wxAppName=jd"),z.click({ptag:"138567.114.18",eid:"W_jdgwxcx_instantReward_jinbi",eparam:a(a({source:o,path:c},t),{},{button:3})})},children:"活动规则"}),Object(re.jsxs)(S.View,{className:"cnt-modal-tt",children:[Object(re.jsxs)(S.View,{children:[Object(re.jsx)(S.View,{children:"我的金币"}),Object(re.jsx)(S.View,{onClick:function(){T(!0),i&&i(),z.click({ptag:"138567.114.18",eid:"W_jdgwxcx_instantReward_jinbi",eparam:a(a({source:o,path:c},t),{},{button:1})})},className:"cnt-modal-count",children:g})]}),Object(re.jsx)(S.View,{className:"cnt-modal-btn",onClick:function(){i&&i(!0),z.click({ptag:"138567.114.18",eid:"W_jdgwxcx_instantReward_jinbi",eparam:a(a({source:o,path:c},t),{},{button:2})})},children:"打款记录"})]}),Object(re.jsx)(S.View,{className:"cnt-modal-bnt",children:Object(re.jsx)(S.View,{className:"cnt-modal-listb",children:Object(re.jsx)(S.View,{children:m.map(function(e,t){return Object(re.jsx)(he,{item:e,propsData:{source:o,path:c},showListModal:C},"".concat(e.encryptAssignmentId,"_").concat(t))})})})})]})}),h&&Object(re.jsx)(We,{item:h,propsData:{source:o,path:c},reload:function(){I()}}),N&&Object(re.jsx)(v,{visible:N,propsData:{source:o,path:c},onhide:function(){T(!1)}})]})},Be=n("ZCnv"),Le=n.n(Be),Ue=function(e){var t=e.percent,n=e.pgColor,o=void 0===n?"#09BB07":n,a={background:"conic-gradient(".concat(o," ").concat(t,"%, rgba(0,0,0,0) ").concat(t,"%, rgba(0,0,0,0) 100%)")};return Object(re.jsx)(S.View,{className:Le.a.circle,children:Object(re.jsx)(S.View,{className:Le.a.shadow,style:a})})},qe=function(e){var t=e.icon,n=e.title,o=e.desc,a=e.onClick;return Object(re.jsxs)(S.View,{className:"".concat(Le.a.flot_result," ").concat(Le.a.slid),onClick:function(){a&&a()},children:[Object(re.jsx)(S.View,{className:Le.a.icon,style:t?{backgroundImage:"url(".concat(t,")")}:{}}),Object(re.jsx)(S.View,{className:Le.a.title,children:n}),Object(re.jsx)(S.View,{className:Le.a.desc,children:o})]})},Fe=n("Q90z"),De=n.n(Fe),ze=function(e){var t=e.visible,n=void 0!==t&&t,o=e.modalType,a=void 0===o?"hb":o,c=e.amount,i=e.point,r=e.onShow,s=e.onOk,l=e.onClose;Object(k.useEffect)(function(){n&&r&&r()},[n]);var d=Object(A.throttle)(function(){l&&l()},1500),u=Object(A.throttle)(function(){s&&s()},1500);return Object(re.jsx)(S.View,{catchMove:!0,style:{display:n?"block":"none",height:0,width:0,lineHeight:0},children:Object(re.jsx)(S.View,{catchMove:!0,className:"".concat(De.a.modal),children:Object(re.jsxs)(S.View,{className:"".concat(De.a.modalBox," ").concat(n?De.a.show:""),children:[Object(re.jsx)(S.View,{className:"".concat(De.a.close),onClick:d}),Object(re.jsx)(S.View,{className:"".concat(De.a.top)}),Object(re.jsxs)(S.View,{className:"".concat(De.a.box," ").concat(De.a[a]),children:[Object(re.jsxs)(S.View,{className:"".concat(De.a.amount),children:[Object(re.jsx)(S.Text,{className:"".concat(De.a.price),children:null!==c&&void 0!==c?c:"--"}),Object(re.jsx)(S.Text,{className:"".concat(De.a.unit),children:"元"})]}),Object(re.jsxs)(S.View,{className:"".concat(De.a.point," ellipse"),children:["需",i,"个金币"]}),Object(re.jsx)(S.View,{className:"".concat(De.a.btn),onClick:u,children:"立即兑换"})]})]})})})},Ge=n("n8+J"),He=n.n(Ge),Je=function(e){var t=e.visible,n=void 0!==t&&t,o=e.bgUrl,a=(e.btnText,e.toUrl),c=e.onShow,i=e.onOk,r=e.onClose;Object(k.useEffect)(function(){n&&c&&c()},[n]);var s=Object(A.throttle)(function(){r&&r()},1500),l=Object(A.throttle)(function(){i&&i(),a&&Object(W.goto)(a)},1500);return Object(re.jsx)(S.View,{catchMove:!0,style:{display:n?"block":"none",height:0,width:0,lineHeight:0},children:Object(re.jsx)(S.View,{catchMove:!0,className:"".concat(He.a.modal),children:Object(re.jsxs)(S.View,{className:"".concat(He.a.modalBox," ").concat(n?He.a.show:""),children:[Object(re.jsx)(S.View,{className:"".concat(He.a.close),onClick:s}),Object(re.jsx)(S.View,{className:"".concat(He.a.box),style:o?{backgroundImage:"url(".concat(o,")")}:{},onClick:l})]})})})},Xe=n("zfD1"),Ye=n.n(Xe),Qe=function(e){var t=e.visible,n=void 0!==t&&t,o=e.bgUrl,a=e.times,c=void 0===a?4:a,i=e.onShow,r=e.onClose,s=d(Object(k.useState)(c),2),l=s[0],u=s[1],m=Object(k.useRef)(c),p=Object(k.useRef)(null),_=function e(){m.current<0?(r&&r(),p.current&&clearTimeout(p.current)):p.current=setTimeout(function(){u(m.current--),e()},1e3)};Object(k.useEffect)(function(){n&&(i&&i(),p.current&&clearTimeout(p.current),u(c),m.current=c,_())},[n]);var b=Object(A.throttle)(function(){p.current&&clearTimeout(p.current),m.current=-1,_()},1500);return Object(re.jsx)(S.View,{catchMove:!0,style:{display:n?"block":"none",height:0,width:0,lineHeight:0},children:Object(re.jsx)(S.View,{catchMove:!0,className:"".concat(Ye.a.modal),children:Object(re.jsxs)(S.View,{className:"".concat(Ye.a.modalBox," ").concat(n?Ye.a.show:""),children:[Object(re.jsx)(S.View,{className:"".concat(Ye.a.box),style:o?{backgroundImage:"url(".concat(o,")")}:{}}),Object(re.jsxs)(S.View,{className:"".concat(Ye.a.desc),children:[l,"s后自动关闭"]}),Object(re.jsx)(S.View,{className:"".concat(Ye.a.close),onClick:b})]})})})},Ze=n("1m/u"),Ke=n.n(Ze),$e=function(e){var t=e.visible,n=void 0!==t&&t,o=e.bgUrl,a=e.times,c=void 0===a?4:a,i=e.onShow,r=e.onClose,s=d(Object(k.useState)(c),2),l=s[0],u=s[1],m=Object(k.useRef)(c),p=Object(k.useRef)(null),_=function e(){m.current<0?(r&&r(),p.current&&clearTimeout(p.current)):p.current=setTimeout(function(){u(m.current--),e()},1e3)};Object(k.useEffect)(function(){n&&(i&&i(),p.current&&clearTimeout(p.current),u(c),m.current=c,_())},[n]);var b=Object(A.throttle)(function(){p.current&&clearTimeout(p.current),m.current=-1,_()},1500);return Object(re.jsx)(S.View,{catchMove:!0,style:{display:n?"block":"none",height:0,width:0,lineHeight:0},children:Object(re.jsx)(S.View,{catchMove:!0,className:"".concat(Ke.a.modal),children:Object(re.jsxs)(S.View,{className:"".concat(Ke.a.modalBox," ").concat(n?Ke.a.show:""),children:[Object(re.jsx)(S.View,{className:"".concat(Ke.a.box),style:o?{backgroundImage:"url(".concat(o,")")}:{},children:Object(re.jsx)(S.View,{className:"".concat(Ke.a.close),onClick:b})}),Object(re.jsxs)(S.View,{className:"".concat(Ke.a.desc),children:[l,"s后自动关闭"]})]})})})},et=n("A/y9"),tt=n("mwpx"),nt=n.n(tt),ot=nt.a.enc.Utf8,at={key:"",iv:""};!function(){if(at.key&&at.iv)return Promise.resolve(at);var e=+new Date;ee.a.$.request.get({url:"".concat("https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/1d630be4-e57c-4838-8129-8dcf75efea87.json","?_t=").concat(e)}).then(function(e){var t=e.body;return at.key=ot.parse(t.key),at.iv=ot.parse(t.iv),at})}();var ct=function(e){return be("getRewardProcess",e)},it=function(e){var t=+new Date,n=O({pin:Object(et.getCookie)("jdpin"),taskId:e.taskId,timestamp:t,businessId:e.businessId});return Se().then(function(t){return _e("miniTask_doTask",{source:e.source,wxcode:t,encrypt:n})})},rt=function(e){return be("miniTask_checkBusiness",e)},st=function(e){return be("miniTask_queryRetainPop",e)},lt=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:4e3;t(e),setTimeout(function(){t(void 0)},n)},dt=n("faye"),ut=n.n(dt),mt={component:!0};Component(Object(y.createNativeComponentConfig)(function(e){var t,n,o,c,i,r=(Object(V.useRouter)()||{params:{}}).params,s=e||{},l=s.source,u=s.businessId,m=s.progressType,p=s.pageShow,_=s.goBackRef,b=s.top,j=s.left,x=s.right,g=s.zIndex,f=s.getDoCheck,w=s.getDoTask,h=s.getSwtichTask,v=s.$scope,O=Object(k.useRef)(!1),y=Object(k.useRef)(!1),N=Object(k.useRef)(0),T=Object(k.useRef)(0),I=Object(k.useRef)(null),R=Object(k.useRef)(!1),E=Object(k.useRef)(!1),M=d(Object(k.useState)(0),2),B=M[0],L=M[1],U=d(Object(k.useState)(),2),q=U[0],F=U[1],D=d(Object(k.useState)(),2),G=D[0],H=D[1],J=d(Object(k.useState)(),2),X=J[0],Y=J[1],Q=d(Object(k.useState)(),2),Z=Q[0],$=Q[1],ee=d(Object(k.useState)(),2),ae=ee[0],ce=ee[1],ie=d(Object(k.useState)(!1),2),se=ie[0],le=ie[1],de=d(Object(k.useState)(""),2),ue=de[0],me=de[1],pe=d(Object(k.useState)(),2),_e=pe[0],be=pe[1],je=d(Object(k.useState)(),2),xe=je[0],fe=je[1],we=d(Object(k.useState)(),2),he=we[0],ve=we[1],Oe=d(Object(k.useState)(),2),ye=Oe[0],Ne=Oe[1],ke=d(Object(k.useState)(),2),Te=ke[0],Ve=ke[1],Ie=d(Object(k.useState)(),2),Se=Ie[0],Re=Ie[1],Ee=d(Object(k.useState)(!0),2),Ce=Ee[0],Pe=Ee[1],We=function(){if(y.current||N.current<=0)return L(100);I.current=setInterval(function(){if(T.current<=N.current){T.current+=.1;var e=T.current/N.current*100;L(e)}else clearTimeout(I.current),y.current=!0,De()},100)},Ae=function(){I.current&&clearTimeout(I.current),O.current=!1},Be=function(){O.current||y.current||(I.current&&clearTimeout(I.current),O.current=!0,We())},Fe=function(){I.current&&clearTimeout(I.current),O.current=!0,y.current=!1,T.current=0,We()},De=function(){var e,t;H({completeNum:null===G||void 0===G?void 0:G.completeNum,targetNum:null===G||void 0===G?void 0:G.targetNum}),me(""),null!==q&&void 0!==q&&null!==(e=q.sourceTask)&&void 0!==e&&e.taskId&&q.login&&E.current&&(((null===G||void 0===G?void 0:G.completeNum)||0)===((null===G||void 0===G?void 0:G.targetNum)||0)-1&&lt(!0,le,2e3),it({businessId:u,source:l,taskId:null===q||void 0===q||null===(t=q.sourceTask)||void 0===t?void 0:t.taskId}).then(function(e){if(0===e.code&&0===e.subCode){var t,n,o,a,c,i,s,d,u,m;e.data.rewardInfo&&(ne(l)||oe(l)&&e.data.rewardInfo.realFlag)&&2!==e.data.rewardInfo.rewardStatus&&(lt({realFlag:e.data.rewardInfo.realFlag,rewardType:e.data.rewardType,visible:!0,icon:null===(c=e.data)||void 0===c||null===(i=c.rewardInfo)||void 0===i?void 0:i.icon,title:2===(null===(s=e.data)||void 0===s?void 0:s.rewardType)?"微信打款通知":"金币到账通知",desc:"来自".concat(oe(l)?"边玩边领":"边看边领","，").concat((null===(d=e.data)||void 0===d||null===(u=d.rewardInfo)||void 0===u?void 0:u.rewardAmount)||"--").concat(2===(null===(m=e.data)||void 0===m?void 0:m.rewardType)?"元微信零钱即将到账":"金币已到账")},ce),z.exposure({ptag:"138567.114.5",eid:"W_jdgwxcx_instantReward_topBannerExpo",eparam:{source:r.source,page:r.page,pinstatus:1,award:e.data.rewardType,type:e.data.rewardInfo.realFlag?2:1}})),e.data.hbPop&&!e.data.exchangePop&&Ne({visible:!0,bgUrl:e.data.hbPop.bgUrl,toUrl:e.data.hbPop.toUrl,btnText:e.data.hbPop.btnText,onShow:function(){z.exposure({ptag:"138567.114.9",eid:"W_jdgwxcx_instantReward_hongbaoExpo",eparam:{source:r.source,page:r.page}})},onClose:function(){Ne(void 0)},onOk:function(){z.click({ptag:"138567.114.10",eid:"W_jdgwxcx_instantReward_hongbao",eparam:{source:r.source,page:r.page}}),Ne(void 0)}}),e.data.exchangePop&&ve({visible:!0,modalType:5===e.data.exchangePop.type?"wx":"hb",amount:e.data.exchangePop.discount,point:e.data.exchangePop.point,onShow:function(){z.exposure({ptag:"138567.114.7",eid:"W_jdgwxcx_instantReward_jinbiduihuanExpo",eparam:{source:r.source,page:r.page}})},onClose:function(){ve(void 0)},onOk:function(){z.click({ptag:"138567.114.8",eid:"W_jdgwxcx_instantReward_jinbiduihuan",eparam:{source:r.source,page:r.page}}),ve(void 0),be({showDModal:!0,source:l,path:1})}}),null!==(t=e.data.rewardInfo)&&void 0!==t&&t.realFlag&&2!==e.data.rewardInfo.rewardStatus&&me(2===e.data.rewardType?"wx":"hb"),null!==(n=e.data.rewardInfo)&&void 0!==n&&n.realFlag&&2===e.data.rewardInfo.rewardStatus&&C.show(e.message),H(e.data);var p={realFlag:null===(o=e.data.rewardInfo)||void 0===o?void 0:o.realFlag,taskId:e.data.taskId,targetNum:e.data.targetNum,completeNum:e.data.completeNum,rewardType:e.data.rewardType,rewardAmount:e.data.rewardAmount,rewardStatus:2!==(null===(a=e.data.rewardInfo)||void 0===a?void 0:a.rewardStatus)};w?w(p):null===v||void 0===v||v.triggerEvent("getDoTask",p)}else C.show(e.message||"活动太火爆了，请稍后再试~"),w?w():null===v||void 0===v||v.triggerEvent("getDoTask")}).catch(function(e){return C.show("活动太火爆了，请稍后再试~")}))},Ge=function(){le(!1),me(""),H(void 0),Y(void 0),L(0),T.current=0,N.current=0,y.current=!1,O.current=!1,E.current=!1,I.current&&clearTimeout(I.current)},He=function(){Ge(),Promise.all([ct({source:l}),te()]).then(function(e){var t=e[0];if(0!==t.code||0!==t.subCode&&102!==t.subCode)F(void 0);else try{if(t.data.taskJumpList&&t.data.taskJumpList.length>0&&z.exposure({ptag:"138567.114.3",eid:"W_jdgwxcx_instantReward_entranceIconExpo",eparam:{source:r.source,page:r.page}}),t.data.login){var n,o,a,c,i,s,d,u,m,p,_,b,j,x;N.current=(null===(n=t.data.sourceTask)||void 0===n?void 0:n.time)||0,z.exposure({ptag:"138567.114.1",eid:"W_jdgwxcx_instantReward_flotIconExpo",eparam:{source:r.source,page:r.page,pinstatus:1,award:null===(o=t.data.sourceTask)||void 0===o?void 0:o.rewardType,completeNum:null===(a=t.data.sourceTask)||void 0===a?void 0:a.completeNum,targetNum:null===(c=t.data.sourceTask)||void 0===c?void 0:c.targetNum}}),t.data.reachLimit?(lt("记得明天继续来领取哦",Y),z.exposure({ptag:"138567.114.13",eid:"W_jdgwxcx_instantReward_tips",eparam:{source:r.source,page:r.page,award:null===(b=t.data.sourceTask)||void 0===b?void 0:b.rewardType,status:4}})):ne(l)&&t.data.firstFlag&&(lt("看视频领".concat(2===(null===(j=t.data.sourceTask)||void 0===j?void 0:j.rewardType)?"微信零钱":"金币"),Y),z.exposure({ptag:"138567.114.13",eid:"W_jdgwxcx_instantReward_tips",eparam:{source:r.source,page:r.page,award:null===(x=t.data.sourceTask)||void 0===x?void 0:x.rewardType,status:2}})),H({completeNum:null===(i=t.data.sourceTask)||void 0===i?void 0:i.completeNum,targetNum:null===(s=t.data.sourceTask)||void 0===s?void 0:s.targetNum});var g={taskId:(null===(d=t.data.sourceTask)||void 0===d?void 0:d.taskId)||"",targetNum:(null===(u=t.data.sourceTask)||void 0===u?void 0:u.targetNum)||0,completeNum:(null===(m=t.data.sourceTask)||void 0===m?void 0:m.completeNum)||0,rewardType:(null===(p=t.data.sourceTask)||void 0===p?void 0:p.rewardType)||0,rewardAmount:(null===(_=t.data.sourceTask)||void 0===_?void 0:_.rewardAmount)||0};if(0===g.rewardType){var f,w=(null===(f=t.data.sourceTask)||void 0===f?void 0:f.pointRate)||1,O=(g.rewardAmount/w).toFixed(2);g.pointAmount=Number(O)/1}h?h(g):null===v||void 0===v||v.triggerEvent("getSwtichTask",g)}else z.exposure({ptag:"138567.114.1",eid:"W_jdgwxcx_instantReward_flotIconExpo",eparam:{source:r.source,page:r.page,pinstatus:0,award:t.data.rewardType}}),z.exposure({ptag:"138567.114.13",eid:"W_jdgwxcx_instantReward_tips",eparam:{source:r.source,page:r.page,award:t.data.rewardType,status:1}}),ne(l)&&(lt(!0,$),z.exposure({ptag:"138567.114.5",eid:"W_jdgwxcx_instantReward_topBannerExpo",eparam:{source:r.source,page:r.page,pinstatus:0,award:t.data.rewardType}}));!Object(V.getStorageSync)("instantReward_userGuidPic")&&t.data.userGuidPic&&(Object(V.setStorageSync)("instantReward_userGuidPic",{_expire:"9876543210000",_data:"1"}),Pe(!1),setTimeout(function(){Pe(!0)},1e3*(t.data.userGuidPicTime||4)),Ve({visible:!0,bgUrl:t.data.userGuidPic,times:t.data.showTime,onShow:function(){},onClose:function(){Ve(void 0)}})),F(t.data)}catch(e){F(void 0),console.log("----------接口报错: ",e)}}).catch(function(){F(void 0)})};Object(k.useEffect)(function(){if(l)return z.pv({}),P.login({mode:"silent"}).then(function(e){He()}).catch(function(e){He()}),function(){Ge()}},[l]),Object(k.useEffect)(function(){K(100,200,"source=".concat(l))},[]),Object(k.useEffect)(function(){m&&ne(l)&&q&&q.login&&!q.reachLimit&&("start"===m&&Be(),"stop"===m&&Ae()),m&&oe(l)&&q&&q.login&&!q.reachLimit&&"over"===m&&De()},[m]),Object(k.useEffect)(function(){if(u&&l&&q&&q.login&&!q.reachLimit){if(null!==G&&void 0!==G&&G.completeNum&&null!==G&&void 0!==G&&G.targetNum&&G.completeNum>=G.targetNum)return He();if(E.current=!1,H({completeNum:null===G||void 0===G?void 0:G.completeNum,targetNum:null===G||void 0===G?void 0:G.targetNum}),me(""),oe(l)){var e,t,n,o,a,c;try{L((Number(u||1)-1)/((null===G||void 0===G?void 0:G.targetNum)||1)*100)}catch(e){console.log("-----设置进度失败: ")}String(u||1)===String((null===G||void 0===G?void 0:G.targetNum)||1)?lt("通过本关可领".concat(null===(t=q.sourceTask)||void 0===t?void 0:t.rewardAmount).concat(2===(null===(n=q.sourceTask)||void 0===n?void 0:n.rewardType)?"元":"金币"),Y):lt("通过".concat(null===(o=q.sourceTask)||void 0===o?void 0:o.targetNum,"关最高领").concat(null===(a=q.sourceTask)||void 0===a?void 0:a.rewardAmount).concat(2===(null===(c=q.sourceTask)||void 0===c?void 0:c.rewardType)?"元":"金币"),Y),z.exposure({ptag:"138567.114.13",eid:"W_jdgwxcx_instantReward_tips",eparam:{source:r.source,page:r.page,award:null===(e=q.sourceTask)||void 0===e?void 0:e.rewardType,status:6}})}if(ne(l)){var i;T.current>0&&T.current<N.current&&B<100&&(lt("需观看".concat(N.current,"秒以上才能获得奖励哦"),Y),z.exposure({ptag:"138567.114.13",eid:"W_jdgwxcx_instantReward_tips",eparam:{source:r.source,page:r.page,award:null===q||void 0===q||null===(i=q.sourceTask)||void 0===i?void 0:i.rewardType,status:3}})),I.current&&clearTimeout(I.current),y.current=!1,O.current=!1,T.current=0,L(0)}rt({businessId:u,source:l}).then(function(e){var t;e.data?(E.current=!0,ne(l)&&("stop"===m?Ae():Fe())):ne(l)&&(y.current=!0,L(100),lt("去看更多新视频领取奖励吧",Y),z.exposure({ptag:"138567.114.13",eid:"W_jdgwxcx_instantReward_tips",eparam:{source:r.source,page:r.page,award:null===q||void 0===q||null===(t=q.sourceTask)||void 0===t?void 0:t.rewardType,status:5}})),f?f(!!e.data):null===v||void 0===v||v.triggerEvent("getDoCheck",!!e.data)})}},[u,q]),Object(k.useEffect)(function(){p&&R.current&&(R.current=!1,He())},[p]),Object(k.useEffect)(function(){if(_){var e=function(){"home"===_?Object(W.goto)("/pages/index/index"):"back"===_?Object(V.navigateBack)():Object(W.goto)(_)};Ce&&"on"===r.backRef?st({source:l}).then(function(t){var n;0===t.code&&0===t.subCode&&null!==(n=t.data)&&void 0!==n&&n.bgImage?Re({visible:!0,bgUrl:t.data.bgImage,times:t.data.closeTime,onShow:function(){z.exposure({ptag:"138567.114.24",eid:"W_jdgwxcx_instantReward_CloseExpo",eparam:{source:r.source,page:r.page,pinstatus:null!==q&&void 0!==q&&q.login?1:0}})},onClose:function(){z.click({ptag:"138567.114.25",eid:"W_jdgwxcx_instantReward_Close",eparam:{source:r.source,page:r.page,pinstatus:null!==q&&void 0!==q&&q.login?1:0}}),Re(void 0),e()}}):e()}).catch(function(t){e()}):e()}},[e]);var Xe=Object(A.throttle)(function(){z.click({ptag:"138567.114.2",eid:"W_jdgwxcx_instantReward_flotIcon",eparam:{source:r.source,page:r.page,pinstatus:0,award:null===q||void 0===q?void 0:q.rewardType}}),R.current=!0,P.doLogin({isNeedOfficialPin:!0,loginColor:{biz:"orderlottery",dpin:0},navBackType:"navigateBack"}).then(function(){console.log("---------login back")})},1500),Ye=Object(A.throttle)(function(){z.click({ptag:"138567.114.6",eid:"W_jdgwxcx_instantReward_topBanner",eparam:{source:r.source,page:r.page,pinstatus:0,award:null===q||void 0===q?void 0:q.rewardType}}),R.current=!0,P.doLogin({isNeedOfficialPin:!0,loginColor:{biz:"orderlottery",dpin:0},navBackType:"navigateBack"}).then(function(){})},1500),Ze=Object(A.throttle)(function(e){e&&(z.click({ptag:"138567.114.4",eid:"W_jdgwxcx_instantReward_entranceIcon",eparam:{source:r.source,page:r.page}}),Object(W.goto)(e))},1500),Ke=Object(A.throttle)(function(){var e,t,n,o;z.click({ptag:"138567.114.2",eid:"W_jdgwxcx_instantReward_flotIcon",eparam:{source:r.source,page:r.page,pinstatus:1,award:null===q||void 0===q||null===(e=q.sourceTask)||void 0===e?void 0:e.rewardType,completeNum:null===q||void 0===q||null===(t=q.sourceTask)||void 0===t?void 0:t.completeNum,targetNum:null===q||void 0===q||null===(n=q.sourceTask)||void 0===n?void 0:n.targetNum}}),2===(null===q||void 0===q||null===(o=q.sourceTask)||void 0===o?void 0:o.rewardType)?fe({visible:!0,source:l,path:2}):be({showDModal:!0,source:l,path:3})},1500),et=Object(A.throttle)(function(){if(null!==ae&&void 0!==ae&&ae.realFlag)z.click({ptag:"138567.114.6",eid:"W_jdgwxcx_instantReward_topBanner",eparam:{source:r.source,page:r.page,pinstatus:1,award:null===ae||void 0===ae?void 0:ae.rewardType,type:2}}),2===(null===ae||void 0===ae?void 0:ae.rewardType)?fe({visible:!0,source:l,path:1}):be({showDModal:!0,source:l,path:2});else{z.click({ptag:"138567.114.6",eid:"W_jdgwxcx_instantReward_topBanner",eparam:{source:r.source,page:r.page,pinstatus:1,award:null===ae||void 0===ae?void 0:ae.rewardType,type:1}});var e=((null===G||void 0===G?void 0:G.targetNum)||0)-((null===G||void 0===G?void 0:G.completeNum)||0),t="".concat(oe(l)?"再玩".concat(e,"个关卡"):"再观看".concat(e,"个视频")).concat(2===(null===ae||void 0===ae?void 0:ae.rewardType)?"即可提现":"即可领取奖励");C.show(t)}},1500);return Object(re.jsx)(re.Fragment,{children:u&&l&&q&&Object(re.jsxs)(re.Fragment,{children:[(null===q||void 0===q?void 0:q.floatIconList)&&Object(re.jsx)(S.View,{className:Le.a.float_icon,style:{top:b,left:j||10,zIndex:g},children:q.floatIconList&&q.floatIconList.map(function(e,t){return Object(re.jsx)(S.View,{className:Le.a.boxleft,style:e.icon?{backgroundImage:"url(".concat(e.icon,")")}:{},onClick:function(){return Ze(e.jumpUrl)}},t)})}),!q.login&&Object(re.jsxs)(re.Fragment,{children:[Object(re.jsxs)(S.View,{className:Le.a.float_icon,style:{top:b,right:x||10,zIndex:g},children:[Object(re.jsxs)(S.View,{className:"".concat(Le.a.box," ").concat(2===q.rewardType?Le.a.wx:Le.a.hb),onClick:Xe,children:[Object(re.jsx)(S.View,{className:"".concat(Le.a.bg," bgcontain"),style:q.taskIcon?{backgroundImage:"url(".concat(q.taskIcon,")")}:{}}),2===q.rewardType?Object(re.jsxs)(S.View,{className:"".concat(Le.a.msg," ").concat(Le.a.find),children:["登录最高领取",q.rewardAmount||"--","元"]}):Object(re.jsxs)(S.View,{className:"".concat(Le.a.tg," ").concat(Le.a.slideUp),children:["+",q.rewardAmount]}),Object(re.jsx)(S.View,{className:Le.a.btn,children:2===q.rewardType?"立即登录":"登录领取"})]}),q.taskJumpList&&q.taskJumpList.map(function(e,t){return Object(re.jsx)(S.View,{className:Le.a.box,style:e.icon?{backgroundImage:"url(".concat(e.icon,")")}:{},onClick:function(){return Ze(e.jumpUrl)}},t)})]}),Z&&Object(re.jsx)(qe,{icon:q.titleIcon,title:"您有最高".concat(q.rewardAmount||"--").concat(2===q.rewardType?"元":"金币","可领取"),desc:"登录领取>",onClick:Ye})]}),q.login&&Object(re.jsxs)(re.Fragment,{children:[Object(re.jsxs)(S.View,{className:Le.a.float_icon,style:{top:b,right:x||10,zIndex:g},children:[Object(re.jsxs)(S.View,{className:"".concat(Le.a.box," ").concat(2===(null===(t=q.sourceTask)||void 0===t?void 0:t.rewardType)?Le.a.wx:Le.a.hb),onClick:Ke,children:[Object(re.jsxs)(S.View,{className:"".concat(Le.a.bg," ").concat("hb"===ue&&Le.a.rotateSmall," ").concat("wx"===ue&&Le.a.wxflag," bgcontain"),style:null!==(n=q.sourceTask)&&void 0!==n&&n.icon?{backgroundImage:"url(".concat(q.sourceTask.icon,")")}:{},children:[!q.reachLimit&&Object(re.jsx)(Ue,{percent:B,pgColor:2===(null===(o=q.sourceTask)||void 0===o?void 0:o.rewardType)?"#09BB07":"#F9311A"}),"wx"===ue&&Object(re.jsxs)(S.View,{className:"".concat(Le.a.wxcount),children:["+",null===G||void 0===G?void 0:G.rewardAmount]})]}),"hb"===ue&&Object(re.jsxs)(re.Fragment,{children:[Object(re.jsx)(S.View,{className:"".concat(Le.a.bg2," ").concat(Le.a.rotateBig," bgcontain"),children:Object(re.jsxs)(S.View,{className:"".concat(Le.a.hbcount),children:["+",null===G||void 0===G||null===(c=G.rewardInfo)||void 0===c?void 0:c.rewardAmount]})}),Object(re.jsx)(S.View,{className:"".concat(Le.a.hba)})]}),"wx"===ue&&Object(re.jsx)(S.View,{className:"".concat(Le.a.wxa)}),X&&Object(re.jsx)(S.View,{className:"".concat(Le.a.msg," ").concat(Le.a.find),children:X}),(null===ae||void 0===ae?void 0:ae.visible)&&!(null===G||void 0===G||!G.rewardAmount)&&Object(re.jsxs)(S.View,{className:"".concat(Le.a.tg," ").concat(Le.a.slideUp),children:["+",G.rewardAmount]}),q.reachLimit?Object(re.jsx)(S.View,{className:Le.a.btn,children:"明天再来"}):Object(re.jsx)(re.Fragment,{children:se?Object(re.jsx)(S.View,{className:Le.a.btn,children:2===(null===(i=q.sourceTask)||void 0===i?void 0:i.rewardType)?"打款中":"发放中"}):Object(re.jsx)(S.View,{className:Le.a.btn,children:oe(l)?Object(re.jsxs)(re.Fragment,{children:["过第",null===G||void 0===G?void 0:G.targetNum,"关"]}):Object(re.jsxs)(re.Fragment,{children:[null===G||void 0===G?void 0:G.completeNum,"/",null===G||void 0===G?void 0:G.targetNum]})})})]}),q.taskJumpList&&q.taskJumpList.map(function(e,t){return Object(re.jsx)(S.View,{className:Le.a.box,style:e.icon?{backgroundImage:"url(".concat(e.icon,")")}:{},onClick:function(){return Ze(e.jumpUrl)}},t)})]}),(null===ae||void 0===ae?void 0:ae.visible)&&Object(re.jsx)(qe,{icon:ae.icon,title:ae.title,desc:ae.desc,onClick:et})]}),(null===xe||void 0===xe?void 0:xe.visible)&&Object(re.jsx)(ge,a(a({},xe),{},{hideModal:function(){fe(void 0)}})),Object(re.jsx)(Me,a(a({},_e),{},{hideModal:function(e){be(void 0),e&&fe({visible:!0,source:l,path:3})}})),Object(re.jsx)(ze,a({},he)),Object(re.jsx)(Je,a({},ye)),Object(re.jsx)(Qe,a({},Te)),Object(re.jsx)($e,a({},Se))]})})},k,ut.a,mt))},"0SAf":function(e,t){e.exports=require("../../../../../common/wxcontext")},"0vqp":function(e,t){e.exports=require("@plato/tarojs/shared")},"1m/u":function(e,t,n){e.exports={modal:"index-module__modal___2CYvb",modalBox:"index-module__modalBox___1HRo4",show:"index-module__show___3TN54","scale-in":"index-module__scale-in___3Qayu",box:"index-module__box___4oF74",close:"index-module__close___1skmZ",desc:"index-module__desc___188D-"}},"3ERX":function(e,t,n){var o=n("cDf5"),a=function(e){return e&&"object"===o(e)&&"default"in e?e:{default:e}}(n("Vlrr")),c={exports:{}};!function(e){var t=a.default.default,n=Object.assign({},t),o=new n.Link(function(e){return t.request(e.requestParams)});n.request=o.request.bind(o),n.addInterceptor=o.addInterceptor.bind(o),n.cleanInterceptors=o.cleanInterceptors.bind(o),n.eventCenter=new n.Events,e.exports=n,e.exports.default=e.exports}(c);var i=c.exports;e.exports=i},"3jax":function(e,t){e.exports=require("@plato/tarojs/components")},"6Qa+":function(e,t,n){},"A/y9":function(e,t){e.exports=require("../../../../../common/cookie-v2/cookie")},F5FC:function(e,t){e.exports=require("@plato/tarojs/react-jsx-runtime")},FBCN:function(e,t,n){},J3Ge:function(e,t,n){(function(e){function o(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=["/pages/index/index","/pages/catemarketing/index/index","/pages/yixiaoshida/index/index","/pages/cart/cart/index","/pages/my/index/index"],o=t.onFail,c=void 0===o?function(){}:o;e.indexOf("jd.com")>=0?a(e,t):n.includes(e)?Object(i.switchTab)({url:e,fail:c}):Object(i.navigateTo)({url:e,fail:c})}function a(t){var o,a=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).onFail,s=void 0===a?function(){}:a,l=(o={},Object(c.a)(o,i.ENV_TYPE.WEAPP,function(){r||(r=n("nFWt")),r.goto("/pages/h5/index",{url:t,fail:s})}),Object(c.a)(o,i.ENV_TYPE.WEB,function(){var n,o;return null===(n=e)||void 0===n||null===(o=n.location)||void 0===o?void 0:o.replace(t)}),o);l[Object(i.getEnv)()]&&l[Object(i.getEnv)()]()}n.d(t,"a",function(){return o});var c=n("rePB"),i=n("3ERX"),r=null}).call(this,n("JKY5").window)},J4Fq:function(e,t,n){},JKY5:function(e,t){e.exports=require("@plato/tarojs/runtime")},Lyzq:function(e,t){e.exports=require("../../../../../common/utils")},NGlB:function(e,t){e.exports=require("../../../../../common/request/request")},Q90z:function(e,t,n){e.exports={modal:"index-module__modal___3ygwV",modalBox:"index-module__modalBox___3HyIE",show:"index-module__show___1IEFJ","scale-in":"index-module__scale-in___1DpO7",close:"index-module__close___Tq34P",top:"index-module__top___1oUGq",box:"index-module__box___3DIcj",hb:"index-module__hb___2jWKW",wx:"index-module__wx___2Sx8s",amount:"index-module__amount___o4d53",price:"index-module__price___33166",unit:"index-module__unit___1m0LF",point:"index-module__point___2209q",btn:"index-module__btn___3iJ9Q"}},Qb6F:function(e,t){e.exports=require("../../../../../common/login/login")},"T+85":function(e,t){e.exports=require("../../../../../api/Ptag/Ptag_utils")},U8pU:function(t,n,o){function a(t){return(a="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return void 0===t?"undefined":e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":e(t)})(t)}o.d(n,"a",function(){return a})},VWz9:function(e,t){e.exports=require("../../../../../api/JDReport/JDReport")},VcOE:function(e,t){e.exports=require("../../../../../common/fe_report/usability")},Vlrr:function(e,t){e.exports=require("@plato/tarojs/taro")},ZCnv:function(e,t,n){e.exports={float_icon:"index-module__float_icon___2t77s",box:"index-module__box___f-Rny",wx:"index-module__wx___3zTaR",hb:"index-module__hb___3UNJr",boxleft:"index-module__boxleft___3GWcR",bg:"index-module__bg___3jVbA",msg:"index-module__msg___6li4j",find:"index-module__find___2Q3cE",findIn:"index-module__findIn___dcj-N",slideUp:"index-module__slideUp___2eBzA",slideUpA:"index-module__slideUpA___2zNy9",btn:"index-module__btn___2gzRo",wxflag:"index-module__wxflag___2CgAW",tg:"index-module__tg___3flU6",bg2:"index-module__bg2___18NUr",flot_result:"index-module__flot_result___FyT7Z",slid:"index-module__slid___MEcCy",slidDown:"index-module__slidDown___2FqQF",icon:"index-module__icon___3I266",title:"index-module__title___TwmB-",desc:"index-module__desc___2E4Qk",circle:"index-module__circle___3Amk8",shadow:"index-module__shadow___3fNr-",hbcount:"index-module__hbcount___1HAhn",wxcount:"index-module__wxcount___rjIao",hba:"index-module__hba___2lY9a",HbA:"index-module__HbA___8EhhE",wxa:"index-module__wxa___27ZiJ",WxA:"index-module__WxA___1_XSR",rotateSmall:"index-module__rotateSmall___1szHQ",RotateSmallA:"index-module__RotateSmallA___1jVzY",rotateBig:"index-module__rotateBig___15uWy",RotateBigA:"index-module__RotateBigA___s0u-u"}},b6xB:function(e,t,n){},cDcd:function(e,t){e.exports=require("@plato/tarojs/react")},cDf5:function(t,n){function o(n){return t.exports=o="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return void 0===t?"undefined":e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":e(t)},t.exports.__esModule=!0,t.exports.default=t.exports,o(n)}t.exports=o,t.exports.__esModule=!0,t.exports.default=t.exports},dbyL:function(e,t){e.exports=require("../../../../../common/navigator")},fRHZ:function(e,t){e.exports=require("../../../../../common/login/login.js")},faye:function(e,t){e.exports=require("@plato/tarojs/react-dom")},mwpx:function(e,t){e.exports=require("../../../../../common/crypto-js/crypto-js")},"n8+J":function(e,t,n){e.exports={modal:"index-module__modal___HtxwD",modalBox:"index-module__modalBox___2W2mX",show:"index-module__show___1CG5R","scale-in":"index-module__scale-in___K5rR9",close:"index-module__close___1_AdH",box:"index-module__box___3LfNR",btn:"index-module__btn___3MiVA"}},nFWt:function(e,t){e.exports=require("../../../../../common/navigator.js")},o46R:function(e,t,n){function o(e,t){if("object"!==Object(c.a)(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t||"default");if("object"!==Object(c.a)(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}function a(e){var t=o(e,"string");return"symbol"===Object(c.a)(t)?t:String(t)}n.d(t,"a",function(){return a});var c=n("U8pU")},"pM/v":function(e,t){e.exports=require("@plato/tarojs/platform-runtime")},rePB:function(e,t,n){function o(e,t,n){return(t=Object(a.a)(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}n.d(t,"a",function(){return o});var a=n("o46R")},tC9I:function(e,t,n){},tqCg:function(e,t,n){e.exports={modal:"index-module__modal___1FYld",body:"index-module__body___1TB4W","slideDown-in":"index-module__slideDown-in___1nTzg",close:"index-module__close___2eRJ6",top:"index-module__top___2JN9O",box:"index-module__box___3LAcp",title:"index-module__title___2_zGC",left:"index-module__left___1aCUX",right:"index-module__right___2qmaP",action:"index-module__action___1C68E","action-show":"index-module__action-show___3jyYI",scrollBox:"index-module__scrollBox___-6grS",list:"index-module__list___2x_Hk",item:"index-module__item___2OSS7","item-left":"index-module__item-left___3B6RW","item-title":"index-module__item-title___3YZF5","item-time":"index-module__item-time___2Ldfh","item-right":"index-module__item-right___3h-cd","item-point":"index-module__item-point____SB5H","item-_point":"index-module__item-_point___2Vm_v","item-btn":"index-module__item-btn___1dOP1",lower:"index-module__lower___2iuLz"}},u1H6:function(e,t){e.exports=require("../../../../../api/Ptag/report_manager")},zNfc:function(e,t,n){e.exports={container_modal:"index-module__container_modal___1HYMK",container_modal_close:"index-module__container_modal_close___3jmwU",container_modal_close_icon:"index-module__container_modal_close_icon___DhvtR",container_modal_content:"index-module__container_modal_content___5fFjc","slideUP-in":"index-module__slideUP-in___1UbIU",container_modal_content_body:"index-module__container_modal_content_body___GYdbd"}},zfD1:function(e,t,n){e.exports={modal:"index-module__modal___3h_qM",modalBox:"index-module__modalBox___RL4cu",show:"index-module__show___1gP1d","scale-in":"index-module__scale-in___2DOWC",close:"index-module__close___3_o_0",shadow:"index-module__shadow___245B6",box:"index-module__box___3qPZ3",desc:"index-module__desc___6m8kO"}}},[["/NsP","runtime","taro"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/instantReward/components/flotIcon/index.js'});require("pages/marketing/instantReward/components/flotIcon/index.js");$gwx68_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_1 || [];
function gz$gwx68_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[8],'i',[[7],[3,'i']]],[[8],'l',[[7],[3,'l']]]])
Z([3,'tmpl_0_container'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_1=true;
var x=['./pages/marketing/instantReward/taro3/comp.wxml','./base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_1_1()
var cI=e_[x[0]].i
_ai(cI,x[1],e_,x[0],1,1)
var oJ=_v()
_(r,oJ)
var lK=_oz(z,1,e,s,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],2,14)
cI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/instantReward/taro3/comp.wxml'] = [$gwx68_XC_1, './pages/marketing/instantReward/taro3/comp.wxml'];else __wxAppCode__['pages/marketing/instantReward/taro3/comp.wxml'] = $gwx68_XC_1( './pages/marketing/instantReward/taro3/comp.wxml' );
	;__wxRoute = "pages/marketing/instantReward/taro3/comp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/instantReward/taro3/comp.js";define("pages/marketing/instantReward/taro3/comp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("./runtime"),require("./taro"),(wx._instantre=wx._instantre||[]).push([["comp","custom-wrapper"],{JKY5:function(r,t){r.exports=require("@plato/tarojs/runtime")}},[["qGQ9","runtime","taro"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/instantReward/taro3/comp.js'});require("pages/marketing/instantReward/taro3/comp.js");$gwx68_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_2 || [];
function gz$gwx68_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'i']],[3,'cn']])
Z([3,'sid'])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[1,'']]])
Z([3,'tmpl_0_container'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_2=true;
var x=['./pages/marketing/instantReward/taro3/custom-wrapper.wxml','./base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_2_1()
var bO=e_[x[0]].i
_ai(bO,x[1],e_,x[0],1,1)
var oP=_v()
_(r,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
var cW=_oz(z,3,fS,oR,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,2,fS,oR,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],3,18)
return cT
}
oP.wxXCkey=2
_2z(z,0,xQ,e,s,gg,oP,'item','index','sid')
bO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/instantReward/taro3/custom-wrapper.wxml'] = [$gwx68_XC_2, './pages/marketing/instantReward/taro3/custom-wrapper.wxml'];else __wxAppCode__['pages/marketing/instantReward/taro3/custom-wrapper.wxml'] = $gwx68_XC_2( './pages/marketing/instantReward/taro3/custom-wrapper.wxml' );
	;__wxRoute = "pages/marketing/instantReward/taro3/custom-wrapper";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/instantReward/taro3/custom-wrapper.js";define("pages/marketing/instantReward/taro3/custom-wrapper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("./runtime"),require("./taro"),(wx._instantre=wx._instantre||[]).push([["custom-wrapper","comp"],{JKY5:function(r,t){r.exports=require("@plato/tarojs/runtime")}},[["1ThL","runtime","taro"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/instantReward/taro3/custom-wrapper.js'});require("pages/marketing/instantReward/taro3/custom-wrapper.js");