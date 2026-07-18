var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-async-components-package/async-components/pop-group-a-dialog/index.json'] = {"component":true,"usingComponents":{"pop-group-a-poster-canvas":"../pop-group-a-poster-canvas/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/pop-group-a-face2face/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster-canvas/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster/index.json'] = {"component":true,"usingComponents":{"basic-price":"../../../components/basic-price/basic-price","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.json'] = {"component":true,"usingComponents":{"countdown":"../countdown/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.json'] = {"component":true,"usingComponents":{"coupon-card":"./components/coupon-card/index","countdown":"./components/countdown/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/share-canvas-2/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/pages/index.json'] = {"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-async-components-package/async-components/pop-group-a-common/poster-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e={posterHeight:796,bgUrl:"https://p0.meituan.net/travelcube/b20f8d6c5078afbe421f7fe0f486b61f43830.png",mainImgBottomHeight:95,qrCodeLeftY:648},o={posterHeight:864,bgUrl:"https://p1.meituan.net/travelcube/cbe8677c45678ca2ef0532c6fbc90a6b45541.png",mainImgBottomHeight:160,qrCodeLeftY:715},i={posterHeight:905,bgUrl:"https://p1.meituan.net/travelcube/a3fa851bae0025ef109e6d6b5434a27846081.png",mainImgBottomHeight:205,qrCodeLeftY:756},r={poi:e,poiWithCoupon:o,goods:i},n={poi:t(t({},e),{},{posterHeight:Math.round(e.posterHeight/.8),mainImgBottomHeight:e.mainImgBottomHeight/.8,qrCodeLeftY:e.qrCodeLeftY/.8}),poiWithCoupon:t(t({},o),{},{posterHeight:Math.round(o.posterHeight/.8),mainImgBottomHeight:o.mainImgBottomHeight/.8,qrCodeLeftY:o.qrCodeLeftY/.8}),goods:t(t({},i),{},{posterHeight:Math.round(i.posterHeight/.8),mainImgBottomHeight:i.mainImgBottomHeight/.8,qrCodeLeftY:i.qrCodeLeftY/.8})};module.exports={UI_RATIO:.8,posterStyleMap:r,posterCanvasStyleMap:n,getTags:function(t){var e=t.ctx,o=t.font,i=t.poi_label,r=t.poi_additional_label;e.font=o;var n=(i||[]).concat(r||[]).concat(["","",""]),a=n.map((function(t){return e.measureText(t).width}));return{firstTag:n[0],secondTag:n[1],firstTagWidth:a[0],secondTagWidth:a[1]}},getSuffixText:function(t,e){var o=[];return t&&o.push(t),e&&e>1&&o.push("/件"),o.join("")},getUnderlinePriceVisible:function(t){var e=t.prefix,o=t.price,i=t.suffix,r=t.cnt;return(e||"").length+String(o||"").split(".").join("").length+(i||"").length+(r>1?1:0)<12}};
},{isPage:false,isComponent:false,currentFile:'sub-async-components-package/async-components/pop-group-a-common/poster-config.js'});$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'style']])
Z([3,'posterGenerateImgUrl'])
Z([[7],[3,'commonInfo']])
Z([[7],[3,'dialogType']])
Z([[7],[3,'poiInfo']])
Z([[7],[3,'productInfo']])
Z([[6],[[7],[3,'qrcodeInfo']],[3,'qrCodePosterUrl']])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'dialogSource']],[1,'new-user-coupon']],[[6],[[7],[3,'discountInfo']],[3,'team_id']]],[[7],[3,'dialogType']]])
Z([3,'top-box'])
Z([a,[3,'share-friends-upper-A-'],z[4]])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'dialogType']],[1,'goods']],[[2,'!'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']]]],[1,'height: 520rpx'],[1,'']])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'poi']])
Z([[2,'?:'],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']],[[2,'<'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[3,'length']],[1,2]]],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']]])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'goods']])
Z([3,'discount-container'])
Z([[2,'?:'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[[2,'?:'],[[7],[3,'labelFloat']],[1,'width: 422rpx'],[1,'']],[1,'margin-top: 16rpx']])
Z([[6],[[7],[3,'productInfo']],[3,'price_tips']])
Z([[6],[[7],[3,'productInfo']],[3,'price_suffix']])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[1,1]]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[[7],[3,'showLabel']]])
Z([[9],[[9],[[9],[[8],'dialogType',[[7],[3,'dialogType']]],[[8],'discountInfo',[[7],[3,'discountInfo']]]],[[8],'dialogSource',[[7],[3,'dialogSource']]]],[[8],'showTips',[[7],[3,'showTips']]]])
Z([3,'pop-group-A-dialog-bottom'])
Z(z[23])
Z([3,'share-friends-bottom-A'])
Z([[6],[[7],[3,'discountInfo']],[3,'tips']])
Z([[7],[3,'showTips']])
Z([[6],[[7],[3,'discountInfo']],[3,'high_commission_label']])
Z([[2,'&&'],[[7],[3,'dialogSource']],[[2,'==='],[[7],[3,'dialogSource']],[1,'new-user-coupon']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'discountInfo']],[3,'act_url']],[[7],[3,'dialogSource']]],[[2,'!=='],[[7],[3,'dialogSource']],[1,'new-user-coupon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'];d_[x[0]]={}
d_[x[0]]["pop-group-A-dialog-bottom"]=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var b=x[0]+':pop-group-A-dialog-bottom'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',25,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,26,e,s,gg)){xC.wxVkey=1
var hG=_v()
_(xC,hG)
if(_oz(z,27,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,28,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,29,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,30,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_mz(z,'pop-group-a-poster-canvas',['bind:posterGenerateImgUrl',2,'commonInfo',1,'dialogType',2,'poiInfo',3,'productInfo',4,'qrCodePosterUrl',5],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,8,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',9,e,s,gg)
var cF=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,12,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
if(_oz(z,13,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
else if(_oz(z,14,e,s,gg)){hG.wxVkey=2
var cI=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,17,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,18,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,19,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(cI,tM)
if(_oz(z,20,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(cI,eN)
if(_oz(z,21,e,s,gg)){eN.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(hG,cI)
}
hG.wxXCkey=1
_(fE,cF)
var bO=_v()
_(fE,bO)
var oP=_oz(z,23,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],1,2492)
_(xC,fE)
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'] = [$gwx6_XC_0, './sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'] = $gwx6_XC_0( './sub-async-components-package/async-components/pop-group-a-dialog/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/pop-group-a-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/pop-group-a-dialog/index.js";define("sub-async-components-package/async-components/pop-group-a-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../adapter/index.js"),i=e(require("../../../utils/rpxTranslate.js")),o=e(require("../../../utils/throttle.js")),r=t.wxAPI.navigateTo;require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{style:String,dialogVisible:Boolean,poiInfo:Object,productInfo:Object,commonInfo:Object,discountInfo:Object,dialogType:String,dialogSource:String,qrcodeInfo:Object},lifetimes:{ready:function(){this.setNavSize()}},observers:{dialogVisible:function(e){var t=this.properties.dialogSource;e&&("new-user-coupon"!==t?this.onPoiOrGoodsView():this.onNewUserCouponView())},"discountInfo.team_id":function(){this.floatLabel()}},data:{showTips:!1,showLabel:!1,labelFloat:!1,navHeight:160},interval:null,methods:{close:function(){this.triggerEvent("close")},onPoiOrGoodsView:function(){this.triggerEvent("popGroupALxReport",{type:"view",bid:"b_waimai_c8o9bt4b_mv"}),this.triggerEvent("popGroupALxReport",{type:"view",bid:"b_waimai_lxe5c2xj_mv",otherParams:{button_name:"微信好友"}}),this.triggerEvent("popGroupALxReport",{type:"view",bid:"b_waimai_lxe5c2xj_mv",otherParams:{button_name:"面对面扫码"}}),this.triggerEvent("popGroupALxReport",{type:"view",bid:"b_waimai_lxe5c2xj_mv",otherParams:{button_name:"保存图片"}})},onNewUserCouponView:function(){this.triggerEvent("popGroupALxReport",{type:"view",bid:"b_waimai_s124sec2_mv",otherParams:{btn_type:1}}),this.triggerEvent("popGroupALxReport",{type:"view",bid:"b_waimai_s124sec2_mv",otherParams:{btn_type:2}}),this.triggerEvent("popGroupALxReport",{type:"view",bid:"b_waimai_s124sec2_mv",otherParams:{btn_type:5}})},onShareClick:function(){var e=this.properties.dialogSource;this.triggerEvent("onShareClick"),"new-user-coupon"===e?this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_s124sec2_mc",otherParams:{btn_type:1}}):this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_lxe5c2xj_mc",otherParams:{button_name:"微信好友"}})},onFace2FaceClick:function(){var e=this.properties.dialogSource;this.triggerEvent("onFace2FaceClick"),"new-user-coupon"===e?this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_s124sec2_mc",otherParams:{btn_type:2}}):this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_lxe5c2xj_mc",otherParams:{button_name:"面对面扫码"}})},onPosterClick:function(){var e=this.properties.dialogSource;this.triggerEvent("onPosterClick"),"new-user-coupon"===e?this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_s124sec2_mc",otherParams:{btn_type:5}}):this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_lxe5c2xj_mc",otherParams:{button_name:"保存图片"}})},onCancelClick:function(){this.triggerEvent("onCancelClick"),this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_mobihigb_mc"})},posterGenerateImgUrl:function(e){var t=e.detail.url;this.triggerEvent("tempfile",{url:t})},jumpActivity:(0,o.default)((function(){r({url:this.properties.discountInfo.act_url}),this.triggerEvent("popGroupALxReport",{type:"click",bid:"b_waimai_kq176vsw_mc"}),this.triggerEvent("close")}),300),showTipsClick:function(){var e=this,t=this.data.showTips;this.setData({showTips:!this.data.showTips}),clearTimeout(this.interval),t||(this.interval=setTimeout((function(){e.setData({showTips:!1})}),3e3))},floatLabel:function(){var e=this;setTimeout((function(){e.createSelectorQuery().select(".discount-container").fields({size:!0},(function(t){t&&((0,i.default)(t.width,"rpx")>320?e.setData({showLabel:!0,labelFloat:!0}):e.setData({showLabel:!0}))})).exec()}),100)},setNavSize:function(){var e=wx.getSystemInfoSync(),t=e.statusBarHeight,o=e.system.indexOf("iOS")>-1?44:48,r=(0,i.default)(o+(t||20),"rpx");this.setData({navHeight:r})}}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/pop-group-a-dialog/index.js'});require("sub-async-components-package/async-components/pop-group-a-dialog/index.js");$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([1,true])
Z([3,'top-panel'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'dialogType']],[1,'goods']],[1,'scan-qrcode-A'],[[2,'?:'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[3,'length']],[1,0]]],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']]],[1,'scan-qrcode-poi-coupon-A'],[1,'scan-qrcode-poi-A']]])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'goods']])
Z([[9],[[8],'discountInfo',[[7],[3,'discountInfo']]],[[8],'qrcodeInfo',[[7],[3,'qrcodeInfo']]]])
Z([3,'goods-facs-sacn-A'])
Z([3,'pop-group-a-discount-container'])
Z([[2,'?:'],[[7],[3,'labelFloat']],[1,'width:412rpx'],[1,'']])
Z([[6],[[7],[3,'productInfo']],[3,'price_tips']])
Z([[6],[[7],[3,'productInfo']],[3,'price_suffix']])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[1,1]]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[[7],[3,'showLabel']]])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'poi']])
Z(z[5])
Z(z[6])
Z([[2,'?:'],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']],[[2,'<'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[3,'length']],[1,2]]],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'];d_[x[0]]={}
d_[x[0]]["goods-facs-sacn-A"]=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var b=x[0]+':goods-facs-sacn-A'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-face2face/index.wxml"],"",1)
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
var z=gz$gwx6_XC_1_1()
var cT=_mz(z,'scroll-view',['catch:tap',0,'catch:touchmove',1,'class',1],[],e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',3,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,4,e,s,gg)){oV.wxVkey=1
var oX=_v()
_(oV,oX)
var lY=_oz(z,6,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],1,398)
var e2=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,9,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,10,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(e2,x5)
if(_oz(z,11,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(e2,o6)
if(_oz(z,12,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(e2,f7)
if(_oz(z,13,e,s,gg)){f7.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
_(oV,e2)
}
var cW=_v()
_(hU,cW)
if(_oz(z,14,e,s,gg)){cW.wxVkey=1
var h9=_v()
_(cW,h9)
var o0=_oz(z,16,e,s,gg)
var cAB=_gd(x[0],o0,e_,d_)
if(cAB){
var oBB=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[0],1,1854)
var c8=_v()
_(cW,c8)
if(_oz(z,17,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(cT,hU)
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'] = [$gwx6_XC_1, './sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'] = $gwx6_XC_1( './sub-async-components-package/async-components/pop-group-a-face2face/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/pop-group-a-face2face/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/pop-group-a-face2face/index.js";define("sub-async-components-package/async-components/pop-group-a-face2face/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../utils/rpxTranslate.js"));require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{style:String,dialogType:String,poiInfo:Object,productInfo:Object,commonInfo:Object,discountInfo:Object,qrcodeInfo:Object},data:{qrCodeUrl:String,showLabel:!1,labelFloat:!1},lifetimes:{ready:function(){this.floatLabel()}},methods:{close:function(){this.triggerEvent("close")},floatLabel:function(){var t=this;setTimeout((function(){t.createSelectorQuery().select(".pop-group-a-discount-container").fields({size:!0},(function(o){o&&((0,e.default)(o.width,"rpx")>320?t.setData({showLabel:!0,labelFloat:!0}):t.setData({showLabel:!0}))})).exec()}),100)}}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/pop-group-a-face2face/index.js'});require("sub-async-components-package/async-components/pop-group-a-face2face/index.js");$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'] = [$gwx6_XC_2, './sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'] = $gwx6_XC_2( './sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/pop-group-a-poster-canvas/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/pop-group-a-poster-canvas/index.js";define("sub-async-components-package/async-components/pop-group-a-poster-canvas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../utils/canvas.js"),o=e(require("../../../utils/business/errorInfoReport.js")),n=require("../pop-group-a-common/poster-config.js"),c=n.UI_RATIO,l=n.posterCanvasStyleMap,s=n.getTags,f=n.getSuffixText,d=n.getUnderlinePriceVisible,p=Math.round(620/c),u=l,g=function(e){var r=e.x1;return(e.x2-r-e.width)/2+r};require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{style:String,dialogType:String,poiInfo:Object,productInfo:Object,commonInfo:Object,discountInfo:Object,qrCodePosterUrl:{type:String,observer:function(e,r){e&&e!==r&&this.drawCanvas()}}},data:{width:p,height:796/c},methods:{close:function(){this.triggerEvent("close")},drawCanvas:function(){var e=this,r=this.properties,a=r.dialogType,o=r.poiInfo||{},n=o.poi_label,c=o.poi_additional_label;if(a){var l=a;"poi"===l&&(n||c||[]).length>0&&(l="poiWithCoupon");var s=u[l].posterHeight;this.setData({width:p,height:s}),this.createSelectorQuery().select("#poster-canvas-of-pop-group-a").fields({node:!0,size:!0}).exec(function(){var r=i(t().mark((function r(i){var o,n,c,f;return t().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i&&i[0]&&i[0].node){r.next=2;break}return r.abrupt("return");case 2:return o=i[0].node,n=o.getContext("2d"),o.width=p,o.height=s,n.clearRect(0,0,o.width,o.height),c=e.properties.commonInfo,f=(c||{}).user_avatar,r.prev=9,r.next=12,e.drawBgImg(o,n,l);case 12:return r.prev=12,r.next=15,e.drawAvatar({canvas:o,ctx:n,user_avatar:f,dialogType:a});case 15:r.next=19;break;case 17:r.prev=17,r.t0=r.catch(12);case 19:return r.next=21,e.drawMain(o,n,l);case 21:return r.next=23,e.drawQrCode(o,n,l);case 23:if("poi"===a&&e.drawTag(n),"goods"!==a){r.next=30;break}return r.next=27,e.drawPoi(o,n);case 27:return e.drawProductPriceList(n),r.next=30,e.drawDownArrow(o,n);case 30:e.generateImgUrl({canvas:o,width:p,height:s}),r.next=35;break;case 33:r.prev=33,r.t1=r.catch(9);case 35:case"end":return r.stop()}}),r,null,[[9,33],[12,17]])})));return function(e){return r.apply(this,arguments)}}())}},reportGenerageImgFail:function(e,r){this.triggerEvent("posterGenerateImgUrl",{url:""});var t=(r||{}).errMsg;o.default.raptorSetMetric("new-user-coupon-generate-poster-fail",1,{apiName:e,errMsg:t})},generateImgUrl:function(e){var r=this,t=e.canvas;e.width,e.height;o.default.raptorSetMetric("new-user-coupon-generate-poster-cnt",1);var i=wx.getFileSystemManager(),a="".concat(wx.env.USER_DATA_PATH,"/sg-pop-group-a-poster-canvas.png"),n=t.toDataURL();n=n.replace("data:image/png;base64,",""),i.writeFile({filePath:a,data:n,encoding:"base64",success:function(){r.triggerEvent("posterGenerateImgUrl",{url:a})},fail:function(e){r.reportGenerageImgFail("writeFile",e)}})},drawBgImg:function(e,r,t){var i=u[t],o=i.posterHeight,n=i.bgUrl;return new Promise((function(t,i){var c=e.createImage();c.src=n,c.onerror=function(){i(new Error("背景图片加载失败"))},c.onload=function(){(0,a.drawCoverImage)({ctx:r,img:c,x:0,y:0,width:p,height:o,fillStyle:"#ffffff"}),t()}}))},drawAvatar:function(e){var r=e.canvas,t=e.ctx,i=e.user_avatar,o="poi"===e.dialogType?"美团外卖这个商家不错，我很满意推荐给你～":"美团外卖这个商品不错，推荐给你~";return new Promise((function(e,n){var l=r.createImage();l.src=i||"https://p0.meituan.net/travelcube/d9b9bf34b5dffe054fb4712d17bc2b1a37954.png",l.onerror=function(){n(new Error("头像图片加载失败"))},l.onload=function(){var r=6/c,i=5/c,n=48/c,s=n;(0,a.drawCircle)({ctx:t,x:30/c,y:28/c,radius:24/c}),t.save(),t.clip(),(0,a.drawCoverImage)({ctx:t,img:l,x:r,y:i,width:n,height:s}),t.restore();var f=28/c;t.font="".concat(f,"px Arial"),t.fillStyle="#FFFFFF",t.fillText(o,r+n+8/c,i+s-f/2),e()}}))},drawMain:function(e,t,i){var o=this.properties,n=o.poiInfo,l=o.productInfo,s=o.dialogType,f="",d="";"poi"===s?(f=(n||{}).poi_picture,d=(n||{}).poi_name):(f=(l||{}).product_pic,d=(l||{}).product_name);var p=u[i].mainImgBottomHeight,g=24/c,x=94/c,h=572/c,w=430/c,v=28/c;return new Promise((function(i,o){var n=e.createImage();n.src=f,n.onerror=function(){o(new Error("主图片加载失败"))},n.onload=function(){var e={ctx:t,x:g,y:x,width:h,height:w,radius:v};(0,a.drawTopRoundedRect)(e),t.save(),t.clip(),e.img=n,(0,a.drawContainImage)(r(r({},e),{},{fillStyle:"#ffffff"})),t.restore(),(0,a.drawBottomRoundedRect)({ctx:t,x:g,y:x+w,width:h,height:p,radius:v,fillStyle:"#FFFFFF"});var o=30/c;(0,a.drawTextWithEllipsis)({ctx:t,text:d,x:g+26/c,y:x+w+o+24/c,font:"".concat(o,"px PingFangSC-Regular"),fillStyle:"#222426",maxWidth:515/c}),i()}}))},drawQrCode:function(e,r,t){var i=this.properties.qrCodePosterUrl;return i?new Promise((function(o,n){var l=e.createImage();l.src=i,l.onerror=function(){n(new Error("二维码图片加载失败"))},l.onload=function(){var e=u[t].qrCodeLeftY,i=235/c,n=4/c,s=130/c-2*n;(0,a.drawCoverImage)({ctx:r,img:l,x:i+n,y:e,width:s,height:s});var f=i+s+24/c,d=e+36/c,p=22/c;r.font="bold ".concat(p,"px PingFangSC-Medium"),r.fillStyle="#FFFFFF",r.fillText("打开微信",f,d),r.fillText("长按或扫描查看",f,d+1.5*p),o()}})):Promise.resolve("")},drawTag:function(e){var r=8/c,t=1/c,i=24/c,o=8/c,n=this.properties.poiInfo||{},l=n.poi_label,f=n.poi_additional_label,d=s({ctx:e,font:"bold ".concat(i,"px Arial"),poi_label:l,poi_additional_label:f}),p=d.firstTag,u=d.secondTag,x=d.firstTagWidth+2*o,h=d.secondTagWidth+2*o,w=8/c,v=g({x1:24/c,x2:596/c,width:x+h+w}),m=v+x+w,b=575/c+24/c,y=i+6/c*2,T=b+y-(i/2-3/c);p&&((0,a.drawBorder)({ctx:e,x:v,y:b,width:x,height:y,borderRadius:r,borderColor:"#f6c6bf",borderWidth:t}),e.font="bold ".concat(i,"px Arial"),e.fillStyle="#FF3C26",e.fillText(p,v+o,T)),u&&((0,a.drawBorder)({ctx:e,x:m,y:b,width:h,height:y,borderRadius:r,borderColor:"#f6c6bf",borderWidth:t}),e.fillText(u,m+t+o,T))},drawPoi:function(e,r){var t=this.properties.poiInfo;return new Promise((function(i,o){var n=e.createImage();n.src=t.poi_picture,n.onerror=function(){o(new Error("商家图片加载失败"))},n.onload=function(){var e=48/c,o=597/c,l=26/c,s={ctx:r,img:n,x:e,y:o,width:l,height:l,radius:4/c};(0,a.drawRoundedRect)(s),r.save(),r.clip(),s.img=n,(0,a.drawCoverImage)(s),r.restore();var f=24/c;(0,a.drawTextWithEllipsis)({ctx:r,text:t.poi_name,x:e+l+8/c,y:o+f,maxWidth:300/c,font:"".concat(f,"px Arial"),fillStyle:"#858687"}),i()}}))},drawProductPriceList:function(e){var r=this.properties.productInfo,t=r.price,i=r.price_tips,o=r.price_suffix,n=r.underline_price,l=r.cnt,s=48/c,p=657/c,u=36/c,g=24/c,x=0;e.fillStyle="#FF0041",i&&(e.font="".concat(g,"px Arial"),x=e.measureText(i).width,e.fillText(i,s,p+u));var h=6/c,w=s+x+h,v=0;t&&(v=(0,a.drawPrice)({ctx:e,x:w,y:p,price:t,symbolSize:24/c,integerSize:36/c,decimalSize:24/c,color:"#FF0041"}).pw);var m=f(o,l);e.font="".concat(g,"px Arial");var b=e.measureText(m).width;e.fillText(m,w+v,p+u);var y=d({prefix:i,price:t,suffix:o,cnt:l});if(n>t&&y){var T="¥".concat(n),I=w+v+b+h;e.font="".concat(g,"px Arial"),e.fillStyle="#A4A5A6",e.fillText(T,I,p+u);var F=e.measureText(T).width;e.fillRect(I,p+u-10/c,F,1)}},drawDownArrow:function(e,r){var t=(this.properties.productInfo||{}).preferential_label;return t?new Promise((function(i,o){var n=e.createImage();n.src="https://p0.meituan.net/travelcube/622cc2605b825a120820fee6f587e0241826.png",n.onerror=function(){o(new Error("下降箭头图片加载失败"))},n.onload=function(){(0,a.drawCoverImage)({ctx:r,img:n,x:360/c,y:630/c,width:214/c,height:88/c}),function(e){var r=e.ctx,t=e.text,i=e.x1,a=e.x2,o=e.y,n=e.color,c=e.size,l=e.fontFamily,s=void 0===l?"Arial":l;r.font="".concat(c,"px ").concat(s);var f=r.measureText(t).width,d=g({x1:i,x2:a,width:f});r.fillStyle=n,r.fillText(t,d,o)}({ctx:r,text:"限时直降",x1:390/c,x2:550/c,y:666/c,color:"#ffffff",size:22/c});var e=18/c,o=28/c,l=670/c+o;r.font="".concat(e," Arial");var s=r.measureText("¥").width,f=t;r.font="".concat(o,"px Arial");var d=r.measureText(f).width,p=4/c,u=g({x1:390/c,x2:550/c,width:s+d+p});r.fillStyle="#ffffff",r.font="".concat(e,"px Arial"),r.fillText("¥",u,l),r.font="".concat(o,"px Arial"),r.fillText(f,u+s+p,l),i()}})):Promise.resolve("")}}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/pop-group-a-poster-canvas/index.js'});require("sub-async-components-package/async-components/pop-group-a-poster-canvas/index.js");$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'poiInfo',[[7],[3,'poiInfo']]],[[8],'productInfo',[[7],[3,'productInfo']]]],[[8],'mainImgBottomHeight',[[7],[3,'mainImgBottomHeight']]]],[[8],'firstTag',[[7],[3,'firstTag']]]],[[8],'secondTag',[[7],[3,'secondTag']]]],[[8],'thirdTag',[[7],[3,'thirdTag']]]],[[8],'underlinePriceVisible',[[7],[3,'underlinePriceVisible']]]])
Z([[2,'||'],[[7],[3,'dialogType']],[1,'poi']])
Z([3,'poi'])
Z([3,'tag-box'])
Z([[7],[3,'firstTag']])
Z([[7],[3,'secondTag']])
Z([3,'goods'])
Z([3,'main-img-bottom-box'])
Z([a,[3,'height: '],[[7],[3,'mainImgBottomHeight']],[3,'rpx;']])
Z([3,'price-box'])
Z([[6],[[7],[3,'productInfo']],[3,'price_tips']])
Z([3,'#FF0041'])
Z([1,24])
Z([3,'bolder'])
Z([1,36])
Z([1,4])
Z([[6],[[7],[3,'productInfo']],[3,'price']])
Z([[6],[[7],[3,'productInfo']],[3,'price_suffix']])
Z([[2,'>'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[1,1]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[[6],[[7],[3,'productInfo']],[3,'price']]],[[7],[3,'underlinePriceVisible']]])
Z([3,'#A4A5A6'])
Z(z[12])
Z([[6],[[7],[3,'productInfo']],[3,'underline_price']])
Z([3,'line-through'])
Z([[6],[[7],[3,'productInfo']],[3,'preferential_label']])
Z([3,'#FFF'])
Z([1,18])
Z(z[13])
Z([1,28])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./sub-async-components-package/async-components/pop-group-a-poster/index.wxml'];d_[x[0]]={}
d_[x[0]]["poi"]=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var b=x[0]+':poi'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-poster/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',3,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["goods"]=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var b=x[0]+':goods'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-poster/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',9,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
var cI=_mz(z,'basic-price',['color',11,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'marginRight',4,'price',5],[],e,s,gg)
_(oD,cI)
var cF=_v()
_(oD,cF)
if(_oz(z,17,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,18,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oD,oH)
if(_oz(z,19,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'basic-price',['color',20,'integerFontSize',1,'price',2,'textDecoration',3],[],e,s,gg)
_(oH,oJ)
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,24,e,s,gg)){xC.wxVkey=1
var lK=_mz(z,'basic-price',['color',25,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'price',4],[],e,s,gg)
_(xC,lK)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var tEB=_v()
_(r,tEB)
var eFB=_oz(z,1,e,s,gg)
var bGB=_gd(x[0],eFB,e_,d_)
if(bGB){
var oHB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
tEB.wxXCkey=3
bGB(oHB,oHB,tEB,gg)
gg.f=cur_globalf
}
else _w(eFB,x[0],1,726)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster/index.wxml'] = [$gwx6_XC_3, './sub-async-components-package/async-components/pop-group-a-poster/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster/index.wxml'] = $gwx6_XC_3( './sub-async-components-package/async-components/pop-group-a-poster/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/pop-group-a-poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/pop-group-a-poster/index.js";define("sub-async-components-package/async-components/pop-group-a-poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../pop-group-a-common/poster-config.js"),i=e.posterStyleMap,t=e.getUnderlinePriceVisible;require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{style:String,dialogType:String,poiInfo:Object,productInfo:Object,commonInfo:Object,discountInfo:Object,qrcodeInfo:Object},observers:{"dialogType, poiInfo":function(){var e=this.properties,t=e.dialogType,o=e.poiInfo||{},r=o.poi_label,n=o.poi_additional_label,a=t||"poi";"poi"===a&&(r||n||[]).length>0&&(a="poiWithCoupon");var p=i[a],s=p.posterHeight,c=p.bgUrl,g=p.mainImgBottomHeight,l=p.qrCodeLeftY,f=function(e){var i=e.poi_label,t=e.poi_additional_label,o=(i||[]).concat(t||[]).concat(["","",""]);return{firstTag:o[0],secondTag:o[1],thirdTag:o[2]}}({poi_label:r,poi_additional_label:n}),d=f.firstTag,b=f.secondTag;this.setData({posterHeight:s,bgUrl:c,mainImgBottomHeight:g,qrCodeLeftY:l,firstTag:d,secondTag:b})},productInfo:function(){var e=this.properties.productInfo,i=e||{},o=i.price_tips,r=i.price,n=i.price_suffix,a=i.cnt,p=t({prefix:o,price:r,suffix:n,cnt:a});this.setData({underlinePriceVisible:p})}},data:{posterHeight:796,bgUrl:"https://p0.meituan.net/ingee/ac4affe4bb96b88935bbc345250a34a5305187.png",mainImgBottomHeight:95,qrCodeLeftY:642,firstTag:"",secondTag:"",underlinePriceVisible:!0},methods:{close:function(){this.triggerEvent("close")},share:function(){this.triggerEvent("share")}}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/pop-group-a-poster/index.js'});require("sub-async-components-package/async-components/pop-group-a-poster/index.js");$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'] = [$gwx6_XC_4, './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'] = $gwx6_XC_4( './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.js";define("sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../utils/timeTool.js");require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{leftSeconds:{type:Number}},observers:{leftSeconds:function(t){this.countdown(t)}},methods:{countdown:function(e){var c=this;t.interval.clearInterval(this.timer),this.timer=t.interval.setInterval((function(){if((e-=1)<=0)return c.setData({text:"00:00:00"}),void t.interval.clearInterval(c.timer);var n=(0,t.formatSeconds)({seconds:e,HH_high_limit:72}),i=n.DD,r=n.HH,o=n.MM,s=n.SS;if(i>=3)c.setData({text:"".concat(i,"天")});else{var a="00".concat(r).slice(-2),l="00".concat(o).slice(-2),v="00".concat(s).slice(-2);c.setData({text:"".concat(a,":").concat(l,":").concat(v)})}}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.js'});require("sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.js");$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-panel'])
Z([[2,'!'],[[7],[3,'isOnlyOne']]])
Z([3,'countdown'])
Z([[7],[3,'isOnlyOne']])
Z([[7],[3,'leftSeconds']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,1,e,s,gg)){cLB.wxVkey=1
}
var hMB=_n('view')
_rz(z,hMB,'class',2,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,3,e,s,gg)){oNB.wxVkey=1
}
else{oNB.wxVkey=2
var cOB=_n('countdown')
_rz(z,cOB,'leftSeconds',4,e,s,gg)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
_(fKB,hMB)
cLB.wxXCkey=1
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'] = [$gwx6_XC_5, './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'] = $gwx6_XC_5( './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.js";define("sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{coupon:{type:Object},isOnlyOne:{type:Boolean,value:!1}},observers:{coupon:function(e){e&&this.setData({leftSeconds:e.etime-e.ctime})}},data:{leftSeconds:0}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.js'});require("sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.js");$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeDialog'])
Z([3,'dialog-panel'])
Z([3,'packet-panel'])
Z([a,[3,'height: '],[[7],[3,'backImgHeight']],[3,'rpx;']])
Z([[7],[3,'couponList']])
Z([3,'coupon_id'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]])
Z(z[7])
Z([[2,'-'],[[6],[[6],[[7],[3,'couponList']],[1,0]],[3,'etime']],[[6],[[6],[[7],[3,'couponList']],[1,0]],[3,'ctime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var lQB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aRB=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var eTB=_v()
_(aRB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_mz(z,'coupon-card',['coupon',6,'isOnlyOne',1],[],xWB,oVB,gg)
_(oXB,cZB)
return oXB
}
eTB.wxXCkey=4
_2z(z,4,bUB,e,s,gg,eTB,'item','index','coupon_id')
var tSB=_v()
_(aRB,tSB)
if(_oz(z,8,e,s,gg)){tSB.wxVkey=1
var h1B=_n('countdown')
_rz(z,h1B,'leftSeconds',9,e,s,gg)
_(tSB,h1B)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
_(lQB,aRB)
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'] = [$gwx6_XC_6, './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'] = $gwx6_XC_6( './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js";define("sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../api/analytics.js"),e={1:{frontImg:"https://p0.meituan.net/ingee/dc5ebee0de25eed55faacb98bf8c2309541813.png",frontImgHeight:385,backImg:"https://p0.meituan.net/ingee/d10109f3a0c75c01ff4c414ec1198e7f752741.png",backImgHeight:650,couponContainerHeight:160,btnBottomHeight:85},2:{frontImg:"https://p0.meituan.net/ingee/69312da9c3491e39ef4465cdc0e590ca481439.png",frontImgHeight:305,backImg:"https://p0.meituan.net/ingee/c6af619692bec9be55c3d1604056e24a775246.png",backImgHeight:700,couponContainerHeight:300,btnBottomHeight:85},3:{frontImg:"https://p0.meituan.net/ingee/70a1bd709b6c026e00119f2f86a3249b419867.png",frontImgHeight:260,backImg:"https://p0.meituan.net/ingee/a9b70952a8841c44145870142d67db8b876376.png",backImgHeight:860,couponContainerHeight:500,btnBottomHeight:50}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{couponList:{type:Array}},observers:{couponList:function(t){var n=(t||[]).length;0!==n&&(n>3&&(n=3),this.setData({frontImg:e[n].frontImg,frontImgHeight:e[n].frontImgHeight,backImg:e[n].backImg,backImgHeight:e[n].backImgHeight,couponContainerHeight:e[n].couponContainerHeight,btnBottomHeight:e[n].btnBottomHeight}))}},methods:{openDialog:function(){this.triggerEvent("displayCouponPacket")},clickUseBtn:function(){this.triggerEvent("hiddenCouponPacket"),this._lxUseBtnClick()},clickCloseBtn:function(){this.triggerEvent("hiddenCouponPacket"),this._lxCloseBtnClick()},_lxCouponPacketView:function(){(0,t.event)({event_type:"view",val_bid:"b_waimai_4v904pe3_mv",val_lab:{}})},_lxUseBtnClick:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_jmlzgvay_mc",val_lab:{}})},_lxCloseBtnClick:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_o994ensx_mc",val_lab:{}})}},attached:function(){this._lxCouponPacketView()}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js'});require("sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js");$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./sub-async-components-package/async-components/share-canvas-2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/share-canvas-2/index.wxml'] = [$gwx6_XC_7, './sub-async-components-package/async-components/share-canvas-2/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/share-canvas-2/index.wxml'] = $gwx6_XC_7( './sub-async-components-package/async-components/share-canvas-2/index.wxml' );
	;__wxRoute = "sub-async-components-package/async-components/share-canvas-2/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/async-components/share-canvas-2/index.js";define("sub-async-components-package/async-components/share-canvas-2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../utils/canvas.js"),i=require("../pop-group-a-common/poster-config.js"),r=i.getTags,o=i.getSuffixText,a=Math.round(937.5),c=Math.round(750);require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{style:String,dialogType:String,poiInfo:Object,productInfo:Object,commonInfo:Object,discountInfo:Object},attached:function(){this.drawCanvas()},observers:{"dialogType, poiInfo, productInfo, commonInfo, discountInfo":function(){this.drawCanvas()}},methods:{drawCanvas:function(){var n=this,i=this.properties.dialogType;if(i){var r=this.createSelectorQuery();this.dpr||(this.dpr=wx.getSystemInfoSync().pixelRatio),r.select("#share-canvas-2").fields({node:!0,size:!0}).exec(function(){var r=t(e().mark((function t(r){var o,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r&&r[0]&&r[0].node){e.next=2;break}return e.abrupt("return");case 2:return o=r[0].node,f=o.getContext("2d"),o.width=a,o.height=c,e.next=8,n.drawBgImg(o,f);case 8:if("goods"!==i){e.next=11;break}return e.next=11,n.drawPoi(o,f);case 11:return e.next=13,n.drawMain(o,f);case 13:return e.next=15,n.drawBtn(o,f);case 15:if("poi"!==i){e.next=18;break}return e.next=18,n.drawPoiCouponList({canvas:o,ctx:f});case 18:"goods"===i&&n.drawProductPriceList(f),n.generateImgUrl(o);case 20:case"end":return e.stop()}}),t)})));return function(e){return r.apply(this,arguments)}}())}},generateImgUrl:function(e){var t=this;wx.canvasToTempFilePath({x:0,y:0,width:a,height:c,destWidth:a,destHeight:c,canvasId:"share-canvas-2",canvas:e,fileType:"jpg",success:function(e){t.triggerEvent("tempfile",{url:e.tempFilePath})},fail:function(){}})},drawBgImg:function(e,t){return new Promise((function(i,r){var o=e.createImage();o.src="https://p0.meituan.net/ingee/79c08dfe1943cc114615dce9c73d153a141854.png",o.onerror=function(){r(new Error("背景图片加载失败"))},o.onload=function(){(0,n.drawCoverImage)({ctx:t,img:o,x:0,y:0,width:a,height:c,fillStyle:"#ffffff"}),i()}}))},drawMain:function(e,t){var i=this.properties,r=i.dialogType,o=i.poiInfo,a=i.productInfo;return new Promise((function(i,c){var f=e.createImage(),d="",s="";"poi"===r?(d=(o||{}).poi_picture,s=(o||{}).poi_name):"goods"===r&&(d=(a||{}).product_pic,s=(a||{}).product_name),f.src=d,f.onerror=function(){c(new Error("主图片加载失败"))},f.onload=function(){var e="poi"===r?160:150,o={ctx:t,x:70,y:295,width:350,height:350,radius:30,fillStyle:"#f7f7f7"};(0,n.drawRoundedRect)(o),t.save(),t.clip(),o.img=f,(0,n.drawContainImage)(o),t.restore(),(0,n.drawTextWithEllipsis)({ctx:t,text:s,x:70,y:e+47.5,maxWidth:800,font:"bold ".concat(47.5,"px PingFangSC-Medium"),fillStyle:"#222426"}),i()}}))},drawBtn:function(e,t){var i=this.properties.dialogType;return new Promise((function(r,o){var a=e.createImage();a.src="https://p0.meituan.net/travelcube/1b18001e67e511733cdecee212afc1fb27613.png",a.onerror=function(){o(new Error("按钮图片加载失败"))},a.onload=function(){var e="poi"===i?"进店逛逛":"立即抢购";(0,n.drawCoverImage)({ctx:t,img:a,x:460,y:525,width:405,height:132.5}),t.font="bold ".concat(57.5,"px PingFangSC-Medium"),t.fillStyle="#222426",t.fillText(e,547.5,607.5),r()}}))},drawPoi:function(e,t){var i=this.properties.poiInfo;return new Promise((function(r,o){var a=e.createImage();a.src=i.poi_picture,a.onerror=function(){o(new Error("商家图片加载失败"))},a.onload=function(){var e={ctx:t,x:70,y:230,width:40,height:40,radius:10};(0,n.drawRoundedRect)(e),t.save(),t.clip(),e.img=a,(0,n.drawCoverImage)(e),t.restore(),(0,n.drawTextWithEllipsis)({ctx:t,text:i.poi_name,x:120,y:267.5,font:"".concat(37.5,"px PingFangSC-Regular"),fillStyle:"#575859",maxWidth:750}),r()}}))},drawPoiCouponList:function(n){var i=this;return t(e().mark((function t(){var o,a,c,f,d,s,u,p,l,g,x,h,m,w,v,y,S,b,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.canvas,a=n.ctx,c=10,f=65,d=5,s=295,u=40,p=i.properties.poiInfo,g=(l=p||{}).poi_label,x=l.poi_additional_label,h=r({ctx:a,font:"".concat(u,"px PingFangSC-Medium"),poi_label:g,poi_additional_label:x}),m=h.firstTag,w=h.secondTag,v=h.firstTagWidth,y=h.secondTagWidth,!m){e.next=12;break}return e.next=12,i.drawPoiCoupon({canvas:o,ctx:a,x:460,y:s,text:m,textWidth:v,fontSize:u,couponEdgeWidth:c,couponEdgeHeight:f,couponPaddingLeft:d});case 12:if(S=0,b=0,(I=v+2*c+2*d)+(y+2*c+2*d)>405?(S=460,b=s+15+f):(S=460+I+20,b=s),!w){e.next=19;break}return e.next=19,i.drawPoiCoupon({canvas:o,ctx:a,x:S,y:b,text:w,textWidth:y,fontSize:u,couponEdgeWidth:c,couponEdgeHeight:f,couponPaddingLeft:d});case 19:case"end":return e.stop()}}),t)})))()},drawPoiCoupon:function(e){var t=e.canvas,i=e.ctx,r=e.x,o=e.y,a=e.text,c=e.textWidth,f=e.fontSize,d=e.couponEdgeWidth,s=e.couponEdgeHeight,u=e.couponPaddingLeft,p=new Promise((function(e,a){var c=t.createImage();c.src="https://p0.meituan.net/ingee/a5a9097f53959c5c572f430ea002cccf487.png",c.onerror=function(){a(new Error("券左侧加载失败"))},c.onload=function(){(0,n.drawCoverImage)({ctx:i,img:c,x:r,y:o,width:d,height:s}),e()}}));i.fillStyle="#ff3c26",i.fillRect(r+d,o,Math.round(c+2*u),s),i.font="bold ".concat(f,"px PingFangSC-Medium"),i.fillStyle="#fff",i.fillText(a,r+d+u,o+f+5);var l=new Promise((function(e,a){var f=t.createImage();f.src="https://p0.meituan.net/ingee/d599518a23d24372847e05a5fa674d25446.png",f.onerror=function(){a(new Error("券左侧加载失败"))},f.onload=function(){(0,n.drawCoverImage)({ctx:i,img:f,x:r+d+c+2*u,y:o,width:d,height:s}),e()}}));return Promise.all([p,l])},drawProductPriceList:function(e){var t=this.properties.productInfo||{},i=t.price_tips,r=t.price,c=t.underline_price,f=t.price_suffix,d=t.preferential_label,s=t.cnt;i&&(e.font="".concat(40,"px PingFangSC-Semibold"),e.fillStyle="#ff3c26",e.fillText(i,460,327.5));var u,p=0,l=327.5,g=0;if(r){var x=(0,n.drawPrice)({ctx:e,x:460,y:l,price:r,symbolSize:50,integerSize:95,decimalSize:50,unitSize:50,color:"#ff3c26",fontWeight:"bold"});p=x.pw,l=x.py,g=x.ps}var h=o(f,s);if(e.font="".concat(50,"px PingFangSC-Regular"),u=e.measureText(h).width,e.fillStyle="#ff3c26",e.fillText("".concat(h),460+p,l),d){var m="立省".concat(d,"元");e.font="".concat(30,"px Arial");var w,v,y=20+e.measureText(m).width,S=0,b=0;p+7.5+y>=405?(b=l-g,S=a-50-y):(b=l-40,S=460+p+u+7.5),w=S+10,v=b+30,(0,n.drawRoundedRect)({ctx:e,x:S,y:b,width:y,height:40,topLeftRadius:20,topRightRadius:20,bottomLeftRadius:0,bottomRightRadius:20,fillStyle:"#fcebe9"}),e.fillStyle="#ff3c26",e.fillText(m,w,v)}if(c>0&&c!==r){!function(e){var t=e.ctx,n=e.price,i=e.x,r=e.y,o=e.size,a=e.fontFamily,c=void 0===a?"Arial":a,f=e.color;t.font="".concat(o,"px ").concat(c),t.fillStyle=f,t.fillText("¥".concat(n),i,r);var d=t.measureText("¥".concat(n)).width;t.fillRect(i,r-.4*o,d,2)}({ctx:e,x:460,y:l+45+17.5,price:c,size:45,color:"#BCBCBD"})}}}});
},{isPage:false,isComponent:true,currentFile:'sub-async-components-package/async-components/share-canvas-2/index.js'});require("sub-async-components-package/async-components/share-canvas-2/index.js");$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./sub-async-components-package/pages/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/pages/index.wxml'] = [$gwx6_XC_8, './sub-async-components-package/pages/index.wxml'];else __wxAppCode__['sub-async-components-package/pages/index.wxml'] = $gwx6_XC_8( './sub-async-components-package/pages/index.wxml' );
	;__wxRoute = "sub-async-components-package/pages/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-async-components-package/pages/index.js";define("sub-async-components-package/pages/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({});
},{isPage:true,isComponent:true,currentFile:'sub-async-components-package/pages/index.js'});require("sub-async-components-package/pages/index.js");