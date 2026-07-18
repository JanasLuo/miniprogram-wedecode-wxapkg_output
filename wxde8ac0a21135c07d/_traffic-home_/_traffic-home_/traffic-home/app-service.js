var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/bus-calendar/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/couponItem/couponItem',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/half-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/switch-tab/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/city/city',{"navigationBarTitleText":"选择城市","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F8F8F8","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/coupon/coupons',{"navigationBarTitleText":"抵用券","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"couponItem":"../../components/couponItem/couponItem","switch-tab":"../../components/switch-tab/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/activity-area/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/business-tip/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/header-banner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/search-calendar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/search-city/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/search-history/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/tab-bus/index',{"component":true,"usingComponents":{"business-tip":"../business-tip/index","search-calendar":"../search-calendar/index","search-city":"../search-city/index","calendar":"../../../../components/bus-calendar/index","search-history":"../search-history/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/tab-flight/index',{"component":true,"usingComponents":{"business-tip":"../business-tip/index","search-calendar":"../search-calendar/index","search-city":"../search-city/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/tab-train/index',{"component":true,"usingComponents":{"business-tip":"../business-tip/index","search-calendar":"../search-calendar/index","search-city":"../search-city/index","search-history":"../search-history/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/index',{"navigationBarTitleText":"机票火车票","navigationBarBackgroundColor":"#D9D9D9","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"switch-tab":"../../components/switch-tab/index","header-banner":"./components/header-banner/index","tab-train":"./components/tab-train/index","tab-flight":"./components/tab-flight/index","tab-bus":"./components/tab-bus/index","activity-area":"./components/activity-area/index"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86 || [];
__WXML_GLOBAL__.ops_set.$gwx86=z;
__WXML_GLOBAL__.ops_init.$gwx86=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx86();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/ab-strategy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.getABStrategy=void 0;var t=e(require("./utils")),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});exports.getABStrategy=function(e,u){return new Promise((function(a){try{var i={layerIds:e,userId:u.userId,uuid:u.uuid,app:"group",platform:t.default.getOS()};r.request({url:"https://apimobile.meituan.com/abtest/v1/getHorizonStrategies",data:i,success:function(e){return e&&e.data?a(e.data):a({})},fail:function(){return a({})}})}catch(e){return a({})}}))};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/ab-strategy.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/account.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.login=exports.getUUID=exports.getMtUser=void 0;var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/objectSpread2"),n=require("../../@babel/runtime/helpers/slicedToArray"),u=require("../../@babel/runtime/helpers/asyncToGenerator"),o=getApp(),i=o.accountSDK,a=(exports.getMtUser=function(){var o=u(e().mark((function u(){var o,s,c,l,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Promise.all([i.getWxIds().then((function(e){return e||null})).catch((function(){return null})),i.getAuthInfo(!0).then((function(e){return e||null})).catch((function(){return null})),a()]);case 3:if(o=e.sent,s=n(o,3),c=s[0],l=s[1],p=s[2],!(c&&l&&p)){e.next=12;break}return e.abrupt("return",t(t(t({},c),l),{},{uuid:p}));case 12:return e.abrupt("return",r({uuid:"",token:"",userId:"",openId:""},"uuid",""));case 13:e.next=18;break;case 15:throw e.prev=15,e.t0=e.catch(0),new Error("获取用户美团账户信息失败");case 18:case"end":return e.stop()}}),u,null,[[0,15]])})));return function(){return o.apply(this,arguments)}}(),exports.getUUID=function(){return o.getUUID()});exports.login=function(){return o.login()};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/account.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getLocalCity=exports.getCityInfo=void 0;var t=require("../../npm/@mtfe/mt-weapp-city/index.js");exports.getLocalCity=function(){return new Promise((function(e){try{t.getLocalCity().then((function(t){e(t)})).catch((function(){e({})}))}catch(t){e({})}}))},exports.getCityInfo=function(){return new Promise((function(e){try{t.getCityInfo().then((function(t){e(t)})).catch((function(){e({})}))}catch(t){e({})}}))};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/city.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/iphonex.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});var n=function(){if(!t.getSystemInfoSync)return!1;if(void 0!==e)return e;try{var n=(t.getSystemInfoSync()||{}).model,i=void 0===n?"":n;i=i.toLowerCase(),e=!!(/iphone\sx/.test(i)||/iphone/.test(i)&&/unknown/.test(i)||/iphone\s11/i.test(i)||/iphone\s12/.test(i))}catch(t){e=!1}return e}();module.exports=n;
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/iphonex.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/navigate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.navigateToFlightListWeb=void 0;var e=t(require("./navigateClient.js")),i="production"===t(require("../config/index")).default.env?"https://awp.meituan.com/rn_flight_traffic-flight-list/FlightListPage.html":"http://test.meituan.com/rn_flight_traffic-flight-list/FlightListPage.html",r=Object.freeze({trafficFlightList:i});exports.navigateToFlightListWeb=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=r.trafficFlightList;return e.default.navigateTo(i,t)};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/navigate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/navigateClient.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/objectSpread2"),a=e(require("./utils")),i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});exports.default={navigateTo:function(e){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{barcol:"FFFFFF",barfcol:"000000"};return new Promise((function(l){var n=Date.now(),p=a.default.queryToBuild(e,r({param:t({trafficsource:"wx_miniprogram"},o)},"_setResultTimeStamp_",n)),d=getApp().globalData.token?1:0,f=p.startsWith("http")?a.default.queryToBuild("/index/pages/h5/traffic-act/h5",{weburl:p,f_userId:d,f_token:d,f_openId:1,app_version:1,noshare:1,barcol:u.barcol||"FFFFFF",barfcol:u.barfcol||"000000"}):p;i.navigateTo({url:f,events:{acceptDataFromOpenedPage:function(e){l({type:e.type,data:e.data&&e.data[0]})}}})}))}};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/navigateClient.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/request/cookie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});exports.default={getAllCookie:function(){var e={};try{e=t.getStorageSync("cookie"),e=JSON.parse(e)}catch(t){e={}}return e},saveCookie:function(e){var o=!1;try{t.setStorageSync("cookie",e),o=!0}catch(e){o=!1}return o},getCookie:function(e){var t,o=this.getAllCookie();return o.hasOwnProperty(e)&&(t=o[e]),t},setCookie:function(t,o){var r=this.getAllCookie();switch(e(t)){case"object":for(var i in t)t.hasOwnProperty(i)&&(r[i]=t[i]);break;case"string":!1!=!o&&(r[t]=o)}return this.saveCookie(r)},delCookie:function(e){var t=this.getAllCookie();return t.hasOwnProperty(e)&&delete t[e],this.saveCookie(t)},clearCookie:function(){return this.saveCookie({})}};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/request/cookie.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/request/qs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../@babel/runtime/helpers/typeof"),e=function(r){function e(n){if(t[n])return t[n].exports;var o=t[n]={exports:{},id:n,loaded:!1};return r[n].call(o.exports,o,o.exports,e),o.loaded=!0,o.exports}var t={};return e.m=r,e.c=t,e.p="",e(0)}([function(r,e,t){e.decode=e.parse=t(1),e.encode=e.stringify=t(2)},function(r){function e(r,e){return Object.prototype.hasOwnProperty.call(r,e)}r.exports=function(r,n,o,u){n=n||"&",o=o||"=";var a={};if("string"!=typeof r||0===r.length)return a;var c=/\+/g;r=r.split(n);var i=1e3;u&&"number"==typeof u.maxKeys&&(i=u.maxKeys);var p=r.length;i>0&&p>i&&(p=i);for(var s=0;p>s;++s){var f,l,d,y,v=r[s].replace(c,"%20"),m=v.indexOf(o);m>=0?(f=v.substr(0,m),l=v.substr(m+1)):(f=v,l=""),d=decodeURIComponent(f),y=decodeURIComponent(l),e(a,d)?t(a[d])?a[d].push(y):a[d]=[a[d],y]:a[d]=y}return a};var t=Array.isArray||function(r){return"[object Array]"===Object.prototype.toString.call(r)}},function(e){function t(r,e){if(r.map)return r.map(e);for(var t=[],n=0;n<r.length;n++)t.push(e(r[n],n));return t}var n=function(e){switch(r(e)){case"string":return e;case"boolean":return e?"true":"false";case"number":return isFinite(e)?e:"";default:return""}};e.exports=function(e,a,c,i){return a=a||"&",c=c||"=",null===e&&(e=void 0),"object"===r(e)?t(u(e),(function(r){var u=encodeURIComponent(n(r))+c;return o(e[r])?t(e[r],(function(r){return u+encodeURIComponent(n(r))})).join(a):u+encodeURIComponent(n(e[r]))})).join(a):i?encodeURIComponent(n(i))+c+encodeURIComponent(n(e)):""};var o=Array.isArray||function(r){return"[object Array]"===Object.prototype.toString.call(r)},u=Object.keys||function(r){var e=[];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&e.push(t);return e}}]);module.exports=e;
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/request/qs.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/request/req.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/possibleConstructorReturn"),r=require("../../../@babel/runtime/helpers/getPrototypeOf"),n=require("../../../@babel/runtime/helpers/inherits"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/slicedToArray"),u=require("../../../@babel/runtime/helpers/typeof"),o=require("../../../@babel/runtime/helpers/classCallCheck"),l=require("../../../@babel/runtime/helpers/createClass"),s=e(require("../../config/config")),c=e(require("../../config/api")),f=e(require("./qs")),h=e(require("./cookie"));function p(e,n,i){return n=r(n),t(e,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(n,i||[],r(e).constructor):n.apply(e,i))}var v=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),d=getApp().$env||"pro",_={timer:0,map:{}},y=function(){function e(){o(this,e)}return l(e,[{key:"header",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return"object"===u(e)&&(this._header=Object.assign(e,this._header)),this}},{key:"loading",value:function(e,t){return"boolean"==typeof e&&(this._loading.enable=e),"string"==typeof t&&(this._loading.text=t),this}},{key:"stream",value:function(e){return this._streamRelease(),this._stream=!1==!e,this}},{key:"get",value:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3?arguments[3]:void 0;return this._request(e,"GET",t,r,{},n)}},{key:"post",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},i=arguments.length>4?arguments[4]:void 0,a=arguments.length>5?arguments[5]:void 0;return r["content-type"]||(r["content-type"]=i||"application/json"),this._request(e,"POST",t,r,n,a)}},{key:"_streamRelease",value:function(){_.timer||(_.timer=setInterval((function(){for(var e in _.map)_.map.hasOwnProperty(e)&&Date.now()-_.map[e]>6e3&&delete _.map[e]}),666))}},{key:"_forward",value:function(e,t){var r=e.split("."),n=a(r,1)[0],i=void 0===n?"":n,u=(0,s.default)()[i],o=u.base,l=u.forworad;"string"==typeof o&&(o=[o]);var c=t;/^https?:\/\//.test(c)||(c=o[0]+c);var f=!0;return o.forEach((function(e){0===c.indexOf(e)&&(f=!1)})),f&&(this._header["x-url"]=c,c=l||c),c}},{key:"_setHeader",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return this._header=Object.assign(e,this._header),this._header}},{key:"_setCookie",value:function(){var e=f.default.stringify(h.default.getAllCookie(),";","=");return""!==e&&(this._header.Cookie=e),this._header}},{key:"_hasApiRule",value:function(e){return"object"===u(this._getApiRule(e))}},{key:"_getApiRule",value:function(e){var t=c.default;return e.split(".").forEach((function(e){t=t&&t[e]})),t}},{key:"_loadMock",value:function(e){var t,r=this._getApiRule(e).mock,n=e.split("."),i=a(n,1)[0];try{t=require("../".concat(i,"/mock/").concat(r,".js"))}catch(e){t={}}return t}},{key:"_isMock",value:function(e){var t=!1,r=this._getApiRule(e);return r&&"dev"===d&&r.hasOwnProperty("mock")&&(t=!0),t}},{key:"_getAttach",value:function(e){var t={},r=this._getApiRule(e);return r&&(r.hasOwnProperty(d)&&"pro"!==d||!r.hasOwnProperty("attach")||(t=r.attach)),t}},{key:"_filterWild",value:function(e){var t={};if("object"===u(e))for(var r in e)/^\$/.test(r)||(t[r]=e[r]);else t=e;return t}},{key:"_wildFilter",value:function(e,t){var r=e;if(/\/\$\w.*(\w|\?|\/)/.test(e)&&"object"===u(t)){var n=[],i=e;i=i.replace(/(\?|#).*/,"").replace(/.*\/\//,""),/\$/g.test(i)&&(n=i.split("/")),n.length>1&&n.forEach((function(e){if(/^\$/g.test(e)){var n=e.replace(/\s/g,"");t.hasOwnProperty(n)&&(r=r.replace(n,t[n]))}}))}return r}},{key:"_urlParamReplace",value:function(e,t){return e.replace(/\$\{([^}]+)\}/g,(function(e,r){return t[r]}))}},{key:"_selectApi",value:function(e){var t=null,r=this._getApiRule(e);return r&&(r.hasOwnProperty(d)?t=r[d]:r.hasOwnProperty("pro")&&(t=r.pro)),t}},{key:"_request",value:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},a=arguments.length>4?arguments[4]:void 0,u=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{},o=this;return new Promise((function(l,s){if(o._stream){if(_.map.hasOwnProperty(e))return s({});_.map[e]=Date.now()}function c(t){if(o._loading.enable)try{v.hideToast()}catch(e){}o._stream&&_.map.hasOwnProperty(e)&&delete _.map[e],200===t.statusCode&&t.data?l(t.data):s(t)}if(o._loading.enable&&v.showToast({title:o._loading.text,icon:"loading",duration:1e4}),o._isMock(e))return c(o._loadMock(e));var h={},p={},d=o._getAttach(e);"GET"===t?h=Object.assign(r,d):(h=d,p=r);var y=o._selectApi(e);h=o._filterWild(h);var g=o._wildFilter(y,r);g=o._urlParamReplace(g,h),a&&(h=Object.assign(h,a||{}));var m=f.default.stringify(h),k=g.indexOf("?")>0?"&":"?";return g=g+k+m,g=o._forward(e,g),o._setHeader(n),o._setCookie(),v.request(i(i({url:g,data:p,method:t,header:o._header},u),{},{success:function(e){c(e)},fail:function(e){s(e)}}))}))}}]),e}(),g=function(e){function t(){var e;return o(this,t),(e=p(this,t))._header={},e._loading={enable:!1,text:"加载中"},e._stream=!1,e}return n(t,y),l(t,[{key:"_init",value:function(){return this}}]),t}(),m=function(e){function t(){return o(this,t),p(this,t,arguments)}return n(t,g),l(t,null,[{key:"header",value:function(){var e=this._init();return e.header.apply(e,arguments)}},{key:"loading",value:function(){var e=this._init();return e.loading.apply(e,arguments)}},{key:"stream",value:function(){var e=this._init();return e.stream.apply(e,arguments)}},{key:"post",value:function(){var e=this._init();return e.post.apply(e,arguments)}},{key:"get",value:function(){var e=this._init();return e.get.apply(e,arguments)}},{key:"_init",value:function(){return new g}}]),t}();exports.default=m;
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/request/req.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/request/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("./req")),r=require("../../config/project"),a=e(require("./utm-tags")),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});a.default.init();var n=0;module.exports=function(e){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=s.showCodeError,u=void 0!==o&&o,d=(s.extractData,s.method),c=void 0===d?"GET":d,f=s.isStream,l=void 0!==f&&f,m=s.showLoading,g=void 0!==m&&m,p=s.ignoreBusinessError,h=void 0!==p&&p,v=c.toUpperCase();a.default.initToken(),a.default.initUserId();var q,j=function(e){parseInt(e.status)===parseInt(n)||h||u&&i.showModal({title:"提示",content:e.message||e.msg,showCancel:!1,confirmText:"知道了",success:function(){return null}})};if("GET"===v)return s.data=s.data||{},q=Object.assign({},a.default.getTags(),s.data),t.default.loading(g).stream(l).get(e,q,s.header||{},s.extraParam||{}).then((function(e){return j(e),e}),(function(e){Promise.reject(e)}));var x=Object.assign({},a.default.getTags(),s.query),P=Object.assign({utm_campaign:r.APP_NAME},s.data);return P.traffic_source&&(x.traffic_source=P.traffic_source),t.default.loading(g).stream(l).post(e,P,s.header||{},x,s.extraParam||{}).then((function(e){return j(e),res}),(function(e){Promise.reject(e)}))};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/request/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/request/utm-tags.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../account"),i=require("../../config/project"),s=t(require("../storage")),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),r=a.getSystemInfoSync()||{},o=/iOS\s/.test(r.system||"")?"iphone":"android";function n(){this.storageKey="/bus/utm-tags",this.tags=a.getStorageSync(this.storageKey)||{}}n.prototype.getTags=function(){return this.tags},n.prototype.setTag=function(t,e){this.tags[t]=e,s.default.set(this.storageKey,this.tags)},n.prototype._initUuid=function(){var t=this;(0,e.getUUID)().then((function(e){t.setTag("uuid",e)}))},n.prototype.initToken=function(){var t=getApp().globalData.token;t&&this.setTag("token",t)},n.prototype.initUserId=function(){var t=getApp().globalData.userId;t&&this.setTag("userId",t)},n.prototype.init=function(){this._initUuid(),this.setTag("trafficsource",i.MINI_SOURCE),this.setTag("coachSource",i.MINI_SOURCE),this.setTag("train_source",i.MINI_SOURCE),this.setTag("src",i.SOUTCE),this.setTag("fromid",i.SOUTCE+"_"+o),this.setTag("platform",o),this.setTag("utm_campaign",i.APP_NAME),this.setTag("utm_medium",o)};exports.default=new n;
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/request/utm-tags.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/route.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.jumpHandler=exports.goPageWebview=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2");require("../../@babel/runtime/helpers/Arrayincludes");var r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),n=function(e){return Boolean(["index/pages/mt/mt","index/pages/order/order-list","index/pages/mine/mine"].find((function(r){return-1!==e.indexOf(r)})))},t=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.url,t=e.redirect,c=void 0!==t&&t,a=e.params,i=void 0===a?null:a;if(e.hasTabBar)r.switchTab({url:n});else{var u=n;i&&(u=o(u,i)),c?r.redirectTo({url:u}):r.navigateTo({url:u})}};function o(e,r){var n=Object.keys(r||{}).reduce((function(e,n){var t=encodeURIComponent(n),o=encodeURIComponent(r[n]);return e&&r[n]?"".concat(e,"&").concat(t,"=").concat(o):r[n]?"".concat(n,"=").concat(o):e}),"");return e.includes("?")?"".concat(e).concat(n?"&".concat(n):""):"".concat(e).concat(n?"?".concat(n):"")}var c=exports.goPageWebview=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.url,n=Object.keys(e).filter((function(r){return null!==e[r]&&null!=e[r]&&"url"!==r})).map((function(r){return"".concat(r,"=").concat(encodeURIComponent(e[r]))})).join("&"),o="/index/pages/h5/traffic-act/h5?weburl=".concat(encodeURIComponent(r)).concat(n?"&".concat(n):"");t({url:o})};exports.jumpHandler=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=r.jumpUrl,a=r.redirect,i=void 0!==a&&a,u=r.originUrl,l=void 0===u?o:u;if(delete r.jumpUrl,o.startsWith("http")){var d=e(e({},r),{},{url:o});c(d)}else{var p=e(e({},r),{},{url:l,hasTabBar:n(l),redirect:i});t(p)}};
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/route.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/storage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/typeof"),t=require("../../@babel/runtime/helpers/classCallCheck"),r=require("../../@babel/runtime/helpers/createClass"),a=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});exports.default=function(){function n(){t(this,n)}return r(n,null,[{key:"set",value:function(e,t){try{a.setStorageSync(e,t)}catch(e){}return this}},{key:"get",value:function(t){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"String",n="";try{n=a.getStorageSync(t)}catch(e){}return n&&"Object"===r&&"object"!==e(n)&&(n=JSON.parse(n)),n}},{key:"remove",value:function(e){try{a.removeStorageSync(e)}catch(e){}return this}},{key:"clear",value:function(){try{a.clearStorageSync()}catch(e){}return this}}]),n}();
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/storage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/typeof"),t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),n={getDateString:function(e){return e.getFullYear()+"-"+(parseInt(e.getMonth()+1,10)>9?e.getMonth()+1:"0"+(e.getMonth()+1))+"-"+(parseInt(e.getDate(),10)>9?e.getDate():"0"+e.getDate())},formatTime:function(t){var n,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd",a=r;if(!t)return"";if("object"!==e(t)){var o=parseInt(t);10===o.toString().length&&(o*=1e3),n=new Date(o)}else n=t;var i={"M+":n.getMonth()+1,"d+":n.getDate(),"h+":n.getHours(),"m+":n.getMinutes(),"s+":n.getSeconds(),"q+":Math.floor((n.getMonth()+3)/3),S:n.getMilliseconds(),w:"日一二三四五六"[n.getDay()]};for(var c in/(y+)/.test(a)&&(a=a.replace(RegExp.$1,String(n.getFullYear()).substr(4-RegExp.$1.length))),i)new RegExp("("+c+")").test(a)&&(a=a.replace(RegExp.$1,1===RegExp.$1.length?i[c]:("00"+String(i[c])).substr(String(i[c]).length)));return a},dateCustomFormat:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"MM月dd日";try{var n=new Date,r=n.getFullYear(),a=n.getMonth(),o=n.getDate(),i=new Date(r,a,o+1),c=new Date(r,a,o+2),s=this.formatTime(n,"yyyy-MM-dd"),g=e;if(!e||e<s){var y=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);g=this.formatTime(y,"yyyy-MM-dd")}var u=g,m=new Date(g),d=this.formatTime(m,t);return{day:d,customTip:u===this.formatTime(n,"yyyy-MM-dd")?"今天":u===this.formatTime(i,"yyyy-MM-dd")?"明天":u===this.formatTime(c,"yyyy-MM-dd")?"后天":" 周"+"日一二三四五六"[m.getDay()],customDay:g}}catch(e){return{}}},getOS:function(){var e=t.getSystemInfoSync()||{};return e.system=e.system||"",e.system.toUpperCase().indexOf("IOS")>-1?"IOS":"Android"},makeEnum:function(t){if("object"===e(t))return Object.keys(t).forEach((function(e){t[t[e]]=e})),t},newDevices:function(){var e=require("./iphonex"),n=t.getSystemInfoSync(),r=!1;if(n.system&&n.platform&&"android"===n.platform.toLowerCase()){var a=n.system.split(" ");a.length>1&&(r=parseInt(a[1])>=10)}return e||r},queryToBuild:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=Object.keys(n),a=r.reduce((function(t,r){var a=encodeURIComponent(r),o=encodeURIComponent("object"===e(n[r])?JSON.stringify(n[r]):n[r]);return t&&n[r]?"".concat(t,"&").concat(a,"=").concat(o):n[r]?"".concat(r,"=").concat(o):t}),"");return t.includes("?")?"".concat(t).concat(a?"&".concat(a):""):"".concat(t).concat(a?"?".concat(a):"")}};module.exports=n;
},{isPage:false,isComponent:false,currentFile:'traffic-home/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/components/couponItem/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),i="c_traffic_79s1jabv";module.exports={useClick:function(c){e.default.moduleClick("b_traffic_3fvomihs_mc",{business_line:c},{category:"traffic",cid:i})},detaileClick:function(c){e.default.moduleClick("b_traffic_cvvmjp65_mc",{business_line:c},{category:"traffic",cid:i})}};
},{isPage:false,isComponent:false,currentFile:'traffic-home/components/couponItem/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/config/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("./project"),e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}).getSystemInfoSync()||{},a=/iOS\s/.test(e.system||"")?"iphone":"android",o={tips:{pro:"/getTipIconCity/".concat(a,"/").concat("4","/").concat(t.SOUTCE,"/"),dev:"/getTipIconCity/".concat(a,"/").concat("4","/").concat(t.SOUTCE,"/"),attach:{}}},c={getRecommendCitys:{pro:"/suggestion/".concat(a,"/").concat("4","/").concat(t.SOUTCE,"/"),dev:"/suggestion/".concat(a,"/").concat("4","/").concat(t.SOUTCE,"/"),attach:{}}};exports.default={busApi:{homePage:{pro:"/travel/coach/homePage",dev:"/travel/coach/homePage",attach:{}},routes:{pro:"/travel/coach/routes",dev:"/travel/coach/routes",attach:{}}},trainApi:{tips:{pro:"/native/relatedInfo/searchPage",dev:"/native/relatedInfo/searchPage",attach:{}},holiday:{pro:"/holiday",dev:"/holiday",attach:{}},switches:{pro:"/switches",dev:"/switches",attach:{}},getRecommendCitys:{pro:"/native/relatedInfo/getRecommendFTD",dev:"/native/relatedInfo/getRecommendFTD",attach:{}}},flightApi:o,trafficApi:{banner:{pro:"/active/homepage/getBanner",dev:"/active/homepage/getBanner",attach:{}},activity:{pro:"/active/homepage/initialize",dev:"/active/homepage/initialize",attach:{}},coupop:{pro:"/active/homepage/trafficCouponInfo",dev:"/active/homepage/trafficCouponInfo",attach:{}},getCitys:{pro:"/transit/persona/city/list",dev:"/transit/persona/city/list",attach:{}},getSuggestCitys:{pro:"/transit/persona/city/suggest",dev:"/transit/persona/city/suggest",attach:{}}},kuxunApi:c};
},{isPage:false,isComponent:false,currentFile:'traffic-home/config/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/config/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("./env")),i={test:{trafficApi:{base:"http://test.i.meituan.com/uts/train",forworad:"http://test.i.meituan.com/uts/train"},busApi:{base:"https://i.meituan.com",forworad:"https://i.meituan.com"},trainApi:{base:"http://test.i.meituan.com/uts/train",forworad:"http://test.i.meituan.com/uts/train"},flightApi:{base:"https://api-flight.meituan.com",forworad:"https://api-flight.meituan.com"},kuxunApi:{base:"https://apiall.hotel.test.sankuai.com",forworad:"https://apiall.hotel.test.sankuai.com"}},staging:{trafficApi:{base:"http://test.i.meituan.com/uts/train",forworad:"http://test.i.meituan.com/uts/train"},busApi:{base:"https://i.meituan.com",forworad:"https://i.meituan.com"},trainApi:{base:"http://test.i.meituan.com/uts/train",forworad:"http://test.i.meituan.com/uts/train"},flightApi:{base:"https://api-flight.meituan.com",forworad:"https://api-flight.meituan.com"},kuxunApi:{base:"https://apiall.hotel.st.sankuai.com",forworad:"https://apiall.hotel.st.sankuai.com"}},production:{trafficApi:{base:"https://apitrain.meituan.com",forworad:"https://apitrain.meituan.com"},busApi:{base:"https://i.meituan.com",forworad:"https://i.meituan.com"},trainApi:{base:"https://apitrain.meituan.com",forworad:"https://apitrain.meituan.com"},flightApi:{base:"https://api-flight.meituan.com",forworad:"https://api-flight.meituan.com"},kuxunApi:{base:"https://api-flight.meituan.com",forworad:"https://api-flight.meituan.com"}}};module.exports=function(a){return function(a){var e=a||(0,t.default)();return i[e]?i[e]:i.production}(a)};
},{isPage:false,isComponent:false,currentFile:'traffic-home/config/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/config/env.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../npm/@mtfe/mt-weapp-event/lib/index.js")),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),n=getApp(),t="release",i="production";try{t=__wxConfig.envVersion}catch(e){}if("production"!==t){var r=o.getStorageSync("$apiPoxyInfo$");console.log("apiPoxyInfo====>",r),i="production"!==(i=r&&r.env||"production")&&"staging"!==i&&"test"!==i?"production":i,e.default.on("apiEnvChanged",(function(e){console.log("api change env to ",e),n.logout(),i="production"!==e&&"staging"!==e&&"test"!==e?i:e,console.log("runtimeEnv is ",i)}))}console.log("init runtimeEnv is ",i);module.exports=function(){return"develop"!=t?"production":(console.log("env is ",i),i)};
},{isPage:false,isComponent:false,currentFile:'traffic-home/config/env.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/config/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),t=Object.freeze({get env(){return(t=e.getStorageSync("$apiPoxyInfo$"))&&t.env||"production";var t}});exports.default=t;
},{isPage:false,isComponent:false,currentFile:'traffic-home/config/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/config/project.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.SOUTCE=exports.MINI_SOURCE=exports.APP_NAME=void 0;exports.APP_NAME="group_wxapp",exports.MINI_SOURCE="miniprogram@wap",exports.SOUTCE="kxmb_wx";
},{isPage:false,isComponent:false,currentFile:'traffic-home/config/project.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/config/webviewConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),require("../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.webviewFlagKeys=exports.getFlags=exports.getFilterFlagUrl=void 0,require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../@babel/runtime/helpers/toConsumableArray"),t=exports.webviewFlagKeys=["f_wxUserInfo","f_userId","f_token","f_utm","f_ci","f_pos","f_finger","f_onShowReload","f_openId","noshare","barcol","barfcol","login_share","app_version","title"];exports.getFilterFlagUrl=function(e){var r=e.split("?")||[],i=r[0],l=((r[1]||"").split("&")||[]).filter((function(e){var r=((e||"").split("=")||[])[0];return!t.includes(r)})).join("&");return"".concat(i).concat(l?"?".concat(l):"")};exports.getFlags=function(i){var l=(((i.split("?")||[])[1]||"").split("&")||[]).map((function(e){return e.split("=")})).filter((function(e){return t.includes(e&&e[0])}));return r(l).reduce((function(r,t){var i=e(t,2),l=i[0],n=i[1];return r[l]=n,r}),{})};
},{isPage:false,isComponent:false,currentFile:'traffic-home/config/webviewConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/city/adapt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e={getListCity:function(t,e){switch(e){case"train":return{id:"",name:t.stationName,code:t.stationCode,pinyin:t.cityEnName};case"flight":return{id:"",name:t.flightCityName,code:t.cityCode,pinyin:t.cityEnName};default:return{}}},getSearchCity:function(e,i){switch(i){case"train":return t({id:e.mtCityId,name:e.stationName,code:e.stationCode,pinyin:e.cityEnName},e);case"flight":return t({id:"",name:e.flightCityName,code:e.cityCode,pinyin:e.cityEnName},e);default:return{}}}};module.exports={BUSINESS_TYPE:{train:1,flight:2,wisdom:3},Adapt:e};
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/city/adapt.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/city/city.api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),e=t(require("../../common/request/request")),n=require("./adapt"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});module.exports={suggests:function(t){var i=t.keyword,a=t.channel,u=n.BUSINESS_TYPE[a];return(0,e.default)("trafficApi.getSuggestCitys",{data:{businessLine:u,international:!1,keyword:i},showLoading:!1,showCodeError:!1}).then((function(t){if(t&&t.data){var e=t.data;return e=(e=e.filter((function(t){return!t.inter}))).map((function(t){t.nearbyAirports&&t.nearbyAirports.length>0&&(t=r(r({},t),t.nearbyAirports[0]));var e=n.Adapt.getSearchCity(t,a);return e.childList&&e.childList.length>0&&(e.childList=e.childList.map((function(t){return n.Adapt.getSearchCity(t,a)}))),e}))}return[]}))},getCities:function(t){var r=n.BUSINESS_TYPE[t];return(0,e.default)("trafficApi.getCitys",{data:{businessLine:r},showLoading:!1,showCodeError:!1}).then((function(r){if(r&&r.data){var e=r.data,i=e.normals,a=e.hots,u=[];for(var o in i)if(i.hasOwnProperty(o)){var s=i[o];s=(s=s.filter((function(t){return!t.inter}))).map((function(r){return n.Adapt.getListCity(r,t)})),u.push({group:o,values:s})}return{cityList:u,hotcity:a=(a=a.filter((function(t){return!t.inter}))).map((function(r){return n.Adapt.getListCity(r,t)}))}}return{}}))},getNationalList:function(){return new Promise((function(t){i.request({url:"https://portal-portm.meituan.com/horn/v1/modules/traffic_common_config",success:function(r){t(r&&r.data&&r.data.traffic_flight_country)},fail:function(){t(null)}})}))},getNationalSuggest:function(t,r,e){if(!e||!t)return[];var n=[];return e.forEach((function(t){t&&t.values.forEach((function(t){t&&t.name&&n.push(t)}))})),n.filter((function(r){return r&&(r.name.indexOf(t)>=0||r.pinyin&&r.pinyin.indexOf(t)>=0)}))}};
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/city/city.api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/city/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),i="c_zgmel0bo",t={pv:function(t){e.default.pageView(i,{custom:{business_line:t}},{category:"traffic"})},searchInputClick:function(t){e.default.moduleClick("b_traffic_tw0g694c_mc",{business_line:t},{category:"traffic",cid:i})},historyCityClick:function(t,c){e.default.moduleClick("b_traffic_blus8dfn_mc",{business_line:t,message:c},{category:"traffic",cid:i})},hotCityClick:function(t,c){e.default.moduleClick("b_traffic_610xni9k_mc",{business_line:t,message:c},{category:"traffic",cid:i})},otherCityClick:function(t,c){e.default.moduleClick("b_traffic_zymy4kt3_mc",{business_line:t,message:c},{category:"traffic",cid:i})}};module.exports=t;
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/city/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/coupon/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),a="c_traffic_79s1jabv";module.exports={couponPV:function(i){e.default.pageView(a,{business_line:i},{category:"traffic"})},tabClick:function(i){e.default.moduleClick("b_traffic_qafyxskk_mc",{tab_name:i},{category:"traffic",cid:a})}};
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/coupon/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/index/bussiness.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.defaultTabs=exports.defaultBanners=exports.SearchType=exports.BusinessType=exports.Adapt=void 0;var t=require("../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../common/storage")),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});exports.BusinessType={NONE:0,TRAIN:1,FLIGHT:2,BUS:3},exports.SearchType={TRAIN:0,FLIGHT:1},exports.Adapt={pickCityFrom:function(e){a.navigateTo({url:"/traffic-home/pages/city/city?channel=".concat(e,"&type=from")})},pickCityTo:function(e){a.navigateTo({url:"/traffic-home/pages/city/city?channel=".concat(e,"&type=to")})},updateSelectedCity:function(e){var t=i.default.get("city.home.".concat(e),"Object")||{},a=t.from,o=t.to,r={};return a&&(r.fromCity={cityName:a.name,cityCode:a.code}),o&&(r.toCity={cityName:o.name,cityCode:o.code}),r},saveCity:function(e,t){var a={from:{name:t.fromCity.cityName,code:t.fromCity.cityCode},to:{name:t.toCity.cityName,code:t.toCity.cityCode}};i.default.set("city.home.".concat(e),JSON.stringify(a))},removeCity:function(e){i.default.remove("city.home.".concat(e))},storeHistroy:function(e,t,a){var o=[].concat(e),r=o.findIndex((function(e){return e.fromCity.cityName===t.fromCity.cityName&&e.toCity.cityName===t.toCity.cityName}));return-1!==r?o.splice(r,1):o.length>=5&&(o=o.slice(0,4)),o.unshift({fromCity:t.fromCity,toCity:t.toCity}),i.default.set("history.".concat(a),o),o},fetchHistory:function(e){return i.default.get("history.".concat(e))||[]},clearHistory:function(e){i.default.remove("history.".concat(e))},storeCommonInfo:function(e,a,o){i.default.set("common.traffic",t(t({},e),{},{startDate:a,searchType:o}))},getCommonInfo:function(){return i.default.get("common.traffic")}},exports.defaultTabs=[{iconId:20001,iconImageUrl:"https://p0.meituan.net/travelcube/79912f591b9d8e03a9555ca08424670b888.png",iconChooseImageUrl:"https://p0.meituan.net/travelcube/ef6774766c5665dbc46a27ee68dfb9a51473.png",iconRedirectUrl:"/traffic-home/pages/index/index",iconName:"首页",isLogin:0},{iconId:20002,iconImageUrl:"https://p0.meituan.net/travelcube/2318ff348256f2d1c17746e3b3285c55741.png",iconChooseImageUrl:"https://p0.meituan.net/travelcube/47304dedb9b5e8c1414a5d200437aabe1311.png",iconRedirectUrl:"/traffic-home/pages/coupon/coupons",iconName:"抵用券",isLogin:1},{iconId:20003,iconImageUrl:"https://p0.meituan.net/travelcube/a3e25cff770b8ad679a307bfc860514a556.png",iconChooseImageUrl:"https://p0.meituan.net/travelcube/f082514e61a6d49cbccc517dce2ffe3d1132.png",iconRedirectUrl:"/index/pages/h5/traffic/h5?weburl=https%3a%2f%2fawp.meituan.com%2fhotel%2fflight-back-rn%2frn_traffic_traffic-order-list%2findex.html%3fmrn_biz%3dtraffic%26mrn_component%3dOrderList%26mrn_entry%3dtraffic-order-list%26notitlebar%3d1%26param%3d%257b%2522trafficsource%2522%253a%2522wx_miniprogram%2522%257d&f_ci=1&f_token=1&f_userId=1&noshare=1&f_onShowReload=traffic_render_id&title=%E5%85%A8%E9%83%A8%E8%AE%A2%E5%8D%95",iconName:"订单",isLogin:1}],exports.defaultBanners=[{activityId:0,redirectUrl:"",imageUrl:"https://p0.meituan.net/travelcube/a3ff9de5633fd3f56d1f019a71921a1f286134.jpg@750w_80q",imageUrlForIphoneX:"https://p0.meituan.net/travelcube/aa92019264b15d17ac81c5a8c7e4b854461686.jpg@750w_80q"}];
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/index/bussiness.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/index/components/search-calendar/lunarUtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r,t;e=[[0,"0212","0313","0412","0512","0610","0710","0808","0907","1006","1105","1204","1303"],[0,"0201","0303","0401","0501","0530","0629","0729","0827","0926","1025","1124","1223"],[2,"0122","0220","0322","0420","0519","0618","0718","0816","0915","1015","1113","1213","1311"],[0,"0210","0310","0409","0508","0606","0706","0804","0903","1003","1101","1201","1231"],[6,"0129","0228","0329","0428","0527","0625","0725","0823","0922","1021","1120","1220","1319"],[0,"0217","0319","0417","0517","0615","0714","0813","0911","1010","1109","1209","1308"],[0,"0206","0308","0407","0506","0605","0704","0802","0901","0930","1029","1128","1228"],[5,"0126","0225","0326","0425","0524","0623","0722","0820","0919","1018","1116","1216","1315"],[0,"0213","0315","0414","0513","0612","0711","0810","0908","1008","1106","1205","1304"],[0,"0203","0304","0403","0502","0601","0701","0730","0829","0927","1027","1125","1225"],[3,"0123","0221","0323","0422","0521","0620","0719","0818","0917","1016","1115","1214","1313"],[0,"0211","0312","0410","0509","0608","0707","0806","0905","1004","1103","1203","1301"],[7,"0131","0301","0331","0429","0528","0627","0726","0825","0923","1023","1122","1222","1320"],[0,"0219","0320","0419","0518","0616","0716","0814","0913","1012","1111","1211","1309"],[0,"0208","0310","0408","0508","0606","0705","0804","0902","1001","1031","1130","1229"],[6,"0128","0227","0328","0426","0526","0624","0723","0822","0920","1019","1118","1217","1316"],[0,"0215","0317","0416","0515","0614","0713","0811","0910","1009","1107","1207","1305"],[0,"0204","0306","0405","0504","0603","0702","0801","0830","0929","1028","1126","1226"],[5,"0124","0223","0325","0423","0523","0622","0721","0820","0918","1018","1116","1216","1314"],[0,"0212","0313","0411","0511","0610","0709","0808","0906","1006","1105","1204","1303"],[0,"0201","0302","0401","0430","0530","0628","0728","0827","0925","1025","1124","1223"],[2,"0122","0220","0322","0420","0519","0618","0717","0816","0914","1014","1113","1212","1311"],[0,"0210","0311","0410","0509","0607","0707","0805","0903","1003","1102","1201","1231"],[7,"0130","0229","0329","0428","0527","0625","0725","0823","0921","1021","1119","1219","1318"],[0,"0217","0319","0417","0517","0615","0714","0813","0911","1010","1109","1208","1307"],[0,"0206","0308","0406","0506","0604","0704","0802","0901","0930","1029","1128","1227"],[5,"0126","0225","0326","0425","0525","0623","0723","0821","0920","1019","1117","1217","1315"],[0,"0214","0314","0413","0513","0611","0711","0810","0908","1008","1106","1205","1304"],[0,"0202","0304","0402","0502","0531","0630","0730","0828","0927","1027","1125","1225"],[3,"0123","0221","0323","0421","0521","0619","0719","0817","0916","1016","1114","1214","1313"],[0,"0211","0313","0411","0510","0609","0708","0806","0905","1005","1103","1203","1302"],[8,"0201","0301","0331","0429","0528","0627","0726","0824","0923","1022","1121","1221","1320"]],t=function(r,t,a,n,u){var o=e[t];if(!o)return!1;for(var l,h,s,c=r.getFullYear(),i=r.getMonth()+1,m=r.getDate(),M=c,f=o.length-1;f>0;f--){l=f;var g=Number(o[f].substring(0,2)),p=Number(o[f].substring(2,4));if(h=(s=u&&g>12?g-12:g)<i||s==i&&p<=m||(g<=a||g>=n)&&u,12==s&&s>i&&1==f&&(h=!0,c--),h)break}return!!h&&(u&&12==g&&(c-=1),{year:c,month:s,day:p,lunarYear:M=u?M-1:M,lunarMonth:l,leapMonth:o[0]})},(r={}).solarToLunar=function(a,n){var u=a.getFullYear()-2021;if(u<0||u>=e.length)throw new Error("Specified date range is invalid.");var o=t(a,u,0,13,!1);if(!(o=o||t(a,u-1,12,99,!0)))return!1;var l=function(e,r,t){var a=e.getTime()-r.getTime();switch(t){case"y":return parseInt(e.getFullYear()-r.getFullYear());case"M":return parseInt(12*(e.getFullYear()-r.getFullYear())+(e.getMonth()-r.getMonth()));case"d":return Math.ceil(a/1e3/60/60/24);case"w":return Math.floor(a/1e3/60/60/24/7);case"h":return Math.floor(a/1e3/60/60);case"m":return Math.floor(a/1e3/60);case"s":return Math.floor(a/1e3);case"ms":return parseInt(a)}}(a,new Date(o.year,o.month-1,o.day),"d")+1,h={leap:o.leapMonth>0&&o.leapMonth+1==o.lunarMonth,year:o.lunarYear,month:o.leapMonth>0&&o.lunarMonth>o.leapMonth?o.lunarMonth-1:o.lunarMonth,day:l,leapMonth:o.leapMonth};return n&&h?r.format(h,n):h},r.monthName=function(e,r,t){var a="正,二,三,四,五,六,七,八,九,十,十一,十二".split(",");return r&&(a[11]="腊"),(t?"闰":"")+a[e-1]+"月"},r.dayName=function(e){switch(e){case 10:return"初十";case 20:return"二十";case 30:return"三十";default:return"初十廿卅".split("")[Math.floor(e/10)]+"一二三四五六七八九十".split("")[(e-1)%10]||e}},r.format=function(e,t){return t.replace(/[TAYyMmdD]/g,(function(t){switch(t){case"y":return e.year;case"m":return r.monthName(e.month,!1,e.leap);case"M":return r.monthName(e.month,!0,e.leap);case"d":return r.dayName(e.day);case"D":return 1==e.day?r.monthName(e.month,!1,e.leap):r.dayName(e.day)}}))},r.getLunarDay=function(e){var t=new Date(e.getFullYear(),e.getMonth(),e.getDate());return r.solarToLunar(t,"D")},module.exports=r;
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/index/components/search-calendar/lunarUtil.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/index/components/tab-train/switches.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/request/request")),a=e(require("../../../../common/storage")),r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),i={get:function(e){var n=r.getStorageSync("/train/switches")||{},s=Number(r.getStorageSync("/train/get-switches-time")||0),o=(new Date).getTime(),u=60*(new Date).getHours()+(new Date).getMinutes();return n&&o-s<18e5&&!(u>330&&u<390||u>1350&&u<1410)&&!e?Promise.resolve(n):(0,t.default)("trainApi.switches",{data:{},showLoading:!1,showCodeError:!1}).then((function(e){var t=e&&e.data;if(t){var r=(new Date).getTime();a.default.set("/train/get-switches-time",r);var n=i.getDefaultData(),s=Object.assign({},n,t);return a.default.set("/train/switches",s),t}})).catch((function(){}))},getDefaultData:function(){var e=r.getStorageSync("/train/switches")||{};return Object.assign({},{calendar:{calendarDay:59,yuShouDay:0},yupiaoThreshold:0,book12306EndTime:"23:00",book12306StartTime:"05:00"},e)}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/index/components/tab-train/switches.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("traffic-home/pages/index/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var c=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),i=require("./bussiness"),t="traffic",l="c_traffic_22gd6lcg";module.exports={indexPV:function(e){c.default.pageView(l,{custom:{business_line:e}},{category:t}),e===i.BusinessType.FLIGHT?c.default.pageView("frontpage_domesticflight",null,{category:t}):e===i.BusinessType.BUS?c.default.pageView("40009222",null,{category:t}):c.default.pageView("210000",null,{category:t})},backClick:function(){c.default.moduleClick("b_traffic_8kb7zros_mc",null,{category:t,cid:l})},bannerClick:function(i){c.default.moduleClick("b_traffic_uc36ohoc_mc",{exchange_resource_id:i},{category:t,cid:l})},bannerShow:function(i){c.default.moduleView("b_traffic_uc36ohoc_mv",{exchange_resource_id:i},{category:t,cid:l})},businessClick:function(i){c.default.moduleClick("b_traffic_ulhw8wyw_mc",{tab_name:i},{category:t,cid:l})},activityShow:function(){c.default.moduleView("b_traffic_dpr77021_mv",null,{category:t,cid:l})},activityClick:function(i,e){c.default.moduleClick("b_traffic_qb70f30s_mc",{index:i,message:e},{category:t,cid:l})},activityBottomShow:function(){c.default.moduleView("b_traffic_hcjthp66_mv",null,{category:t,cid:l})},activityBottomClick:function(){c.default.moduleClick("b_traffic_hcjthp66_mc",null,{category:t,cid:l})},bottomClick:function(i){c.default.moduleClick("b_traffic_9el3ocma_mc",{tab_name:i},{category:t,cid:l})},flightTabView:function(){c.default.moduleView("b_traffic_7bfwpto9_mv",null,{category:t,cid:l}),c.default.pageView("frontpage_domesticflight",null,{category:t})},flightTipsView:function(){c.default.moduleView("b_traffic_wi96a9q0_mv",null,{category:t,cid:l})},flightTipsClick:function(){c.default.moduleClick("b_traffic_wi96a9q0_mc",null,{category:t,cid:l})},flightSearchClick:function(){c.default.moduleClick("b_traffic_zt02evfx_mc",null,{category:t,cid:l})},flightDateClick:function(){c.default.moduleClick("b_traffic_cdhyhxqv_mc",null,{category:t,cid:l})},flightFromClick:function(){c.default.moduleClick("b_traffic_6qnxszrx_mc",null,{category:t,cid:l})},flightToClick:function(){c.default.moduleClick("b_traffic_4c5tgfkx_mc",null,{category:t,cid:l})},flightSwapClick:function(){c.default.moduleClick("b_traffic_e12gdzqu_mc",null,{category:t,cid:l})},trainTabView:function(){c.default.moduleView("b_traffic_tf7v2iii_mv",null,{category:t,cid:l}),c.default.pageView("210000",null,{category:t})},trainTipsView:function(){c.default.moduleView("b_traffic_iresfknx_mv",null,{category:t,cid:l})},trainTipsClick:function(){c.default.moduleClick("b_traffic_iresfknx_mc",null,{category:t,cid:l})},trainHistoryClick:function(){c.default.moduleClick("b_traffic_5m14k5u9_mc",null,{category:t,cid:l})},trainCleanClick:function(){c.default.moduleClick("b_traffic_83ped2jt_mc",null,{category:t,cid:l})},trainSearchClick:function(i){c.default.setTag("traffic",{c_traffic_22gd6lcg:{bid:"b_traffic_dn7l5gnu_mc",tips_type:"-999",tips:"0"}}),c.default.moduleClick("b_traffic_dn7l5gnu_mc",{student_ticket_status:i,tips:"-999",tips_type:"0"},{category:t,cid:l})},trainDateClick:function(){c.default.moduleClick("b_traffic_pmgtji9z_mc",null,{category:t,cid:l})},trainFromClick:function(){c.default.moduleClick("b_traffic_bzzo5njy_mc",null,{category:t,cid:l})},trainToClick:function(){c.default.moduleClick("b_traffic_rtwanh2z_mc",null,{category:t,cid:l})},trainSwapClick:function(){c.default.moduleClick("b_traffic_mzpj0ec9_mc",null,{category:t,cid:l})},trainStudentClick:function(i){c.default.moduleClick("b_traffic_ojqqj5lk_mc",{type:i},{category:t,cid:l})},trainHighClick:function(){c.default.moduleClick("b_traffic_qau3mxqa_mc",null,{category:t,cid:l})},busTabView:function(){c.default.moduleView("b_traffic_97g1mo8a_mv",null,{category:t,cid:l}),c.default.pageView("40009222",null,{category:t})},busHistoryClick:function(){c.default.moduleClick("b_traffic_uqkebnur_mc",null,{category:t,cid:l})},busCleanClick:function(){c.default.moduleClick("b_traffic_gbob5wwt_mc",null,{category:t,cid:l})},busSearchClick:function(){c.default.moduleClick("b_traffic_lqfuub8a_mc",null,{category:t,cid:l})},busFromClick:function(){c.default.moduleClick("b_traffic_0rxg7x2c_mc",null,{category:t,cid:l})},busToClick:function(){c.default.moduleClick("b_traffic_54cayy6p_mc",null,{category:t,cid:l})},busSwapClick:function(){c.default.moduleClick("b_traffic_m9qm3jsa_mc",null,{category:t,cid:l})},busDateClick:function(){c.default.moduleClick("b_traffic_noi7rbso_mc",null,{category:t,cid:l})}};
},{isPage:false,isComponent:false,currentFile:'traffic-home/pages/index/lxstat.js'});$gwx86_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_0 || [];
function gz$gwx86_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'half-modal-external-class'])
Z([[7],[3,'_calendarModalData']])
Z([3,'true'])
Z([3,'height: 100%;'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_0=true;
var x=['./traffic-home/components/bus-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_0_1()
var oB=_mz(z,'half-modal',['containerClass',0,'modalData',1],[],e,s,gg)
var xC=_mz(z,'scroll-view',['scrollY',2,'style',1,'throttle',2],[],e,s,gg)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/bus-calendar/index.wxml'] = [$gwx86_XC_0, './traffic-home/components/bus-calendar/index.wxml'];else __wxAppCode__['traffic-home/components/bus-calendar/index.wxml'] = $gwx86_XC_0( './traffic-home/components/bus-calendar/index.wxml' );
	;__wxRoute = "traffic-home/components/bus-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/components/bus-calendar/index.js";define("traffic-home/components/bus-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=a(require("../../../npm/date-fns/format/index.js")),e=a(require("../../../npm/date-fns/start_of_today/index.js")),s=a(require("../../../npm/date-fns/start_of_month/index.js")),i=a(require("../../../npm/date-fns/start_of_week/index.js")),n=a(require("../../../npm/date-fns/end_of_day/index.js")),d=a(require("../../../npm/date-fns/end_of_month/index.js")),o=a(require("../../../npm/date-fns/end_of_week/index.js")),r=a(require("../../../npm/date-fns/add_days/index.js")),l=a(require("../../../npm/date-fns/add_months/index.js")),u=a(require("../../../npm/date-fns/add_weeks/index.js")),f=a(require("../../../npm/date-fns/is_before/index.js")),h=a(require("../../../npm/date-fns/is_equal/index.js")),p=a(require("../../../npm/date-fns/is_same_day/index.js")),c=a(require("../../../npm/date-fns/is_same_month/index.js")),D=a(require("../../../npm/date-fns/is_within_range/index.js")),y=a(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),m=a(require("../../../npm/date-fns/difference_in_days/index.js"));Component({properties:{calendarModalData:{type:Object,value:{}},channel:{type:String,value:""},avaliableDispatchDays:{type:Number,value:29},avaliableReserveDays:{type:Number,value:0},startDate:{type:String,value:""},avaliableDispatchDayRanges:{type:Array,value:[]},completionMonth:{type:Boolean,value:!1},calendarDays:{type:Array,value:[]}},data:{_calendarModalData:{modalTitle:"日历",isShow:!1,showCloseBtn:!0},dayTips:[],months:[],today:"",lastVisableDay:"",dispatchDay:""},pageLifetimes:{},observers:{calendarModalData:function(a){this.setData({_calendarModalData:a})},calendarDays:function(a){var t=this;a&&a.length>0&&this.setData({dayTips:a},(function(){t.setData({months:t.getMonths()})}))},"calendarModalData.isShow":function(a){a&&this.setData({months:this.getMonths()})}},methods:{getMonths:function(){var a=this,t=(0,e.default)(),i=(0,n.default)((0,r.default)((0,e.default)(),this.data.avaliableDispatchDays+this.data.avaliableReserveDays)),o=(0,y.default)((0,d.default)(i),i);this.data.completionMonth&&(i=(0,r.default)(i,o)),this.setData({today:t,lastVisableDay:i,dispatchDay:this.getDispatchDay()});for(var u=[],h=(0,s.default)(t);(0,f.default)(h,i);h=(0,l.default)(h,1)){var p=(0,c.default)(h,t)?t:h,D=(0,c.default)(h,i)?i:(0,d.default)(h);u.push(this.getMonth(p,D))}var m=0;return u.forEach((function(t){return t.weeks.forEach((function(t){return t.days.forEach((function(t){if(t.shouldShow){var e=a.data.avaliableDispatchDays+a.data.avaliableReserveDays;m>a.data.avaliableDispatchDays&&m<=e?t.isAvaliableReserveDay=!0:a.data.completionMonth&&m>e&&(t.disabled=!0),m+=1}t.tips=a.getDayTips(t)}))}))})),u},getMonth:function(a,e){for(var s={text:(0,t.default)(a,"YYYY年M月"),startDate:a,endDate:e,weeks:[]},n=(0,i.default)(a);(0,f.default)(n,e);n=(0,u.default)(n,1))s.weeks.push(this.getWeek(n,(0,o.default)(n),a));return s},getWeek:function(a,t,e){for(var s={startDate:a,endDate:t,days:[]},i=s.startDate;(0,f.default)(i,t);i=(0,r.default)(i,1))s.days.push(this.getDay(i,e));return s},getDay:function(a,e){var s=(0,c.default)(a,e)&&(0,f.default)(a,this.data.lastVisableDay)&&((0,f.default)(this.data.today,a)||(0,h.default)(this.data.today,a)),i={date:String(a),shouldShow:s,isDispatchDay:(0,p.default)(a,this.data.dispatchDay)&&s,text:(0,t.default)(a,"D"),bottomTip:(0,p.default)(a,this.data.dispatchDay)&&s?"出发":""};return this.data.avaliableDispatchDayRanges.length&&(i.disabled=this.data.avaliableDispatchDayRanges.every((function(t){return!(0,D.default)(a,t.startDate,t.endDate)}))),i},getDayTips:function(a){var t={};if(a.shouldShow){var e=a.date;switch((0,m.default)(e,this.data.today)){case 0:t.content="今天";break;case 1:t.content="明天"}this.data.dayTips.forEach((function(s){(0,p.default)(s.date,e)&&(t.topTip=s.topTip,t.topTip&&s.topColor&&(a.topTipColor=s.topColor),s.content&&(t.content=s.content),t.color=s.color,t.bottomTip=s.tip||s.bottomTip,t.bottomTip&&s.bottomColor&&(a.bottomTipColor=s.bottomColor))})),(0,p.default)(this.data.dispatchDay,e)&&(a.topTipColor="rgba(0,0,0,0.84)",a.bottomTipColor="rgba(0,0,0,0.84)",t.color="rgba(0,0,0,0.84)",t.bottomTip=a.bottomTip)}return t},getDispatchDay:function(){var a=new Date;return new Date(this.data.startDate)||(0,r.default)(a,1)},onSelectDispatchDay:function(a){var t=a.currentTarget.dataset.day;!t.disabled&&t.shouldShow&&this.triggerEvent("onDateSelect",{date:String(t.date)}),this.closeModal()},closeModal:function(){this.setData({_calendarModalData:Object.assign(this.data._calendarModalData,{isShow:!1})})}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/components/bus-calendar/index.js'});require("traffic-home/components/bus-calendar/index.js");$gwx86_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_1 || [];
function gz$gwx86_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-container'])
Z([3,'coupon-info'])
Z([a,[3,'cp-price-view '],[[6],[[7],[3,'DATA_TYPE']],[[7],[3,'type']]]])
Z([[2,'!'],[[6],[[7],[3,'info']],[3,'speedUpPack']]])
Z([[6],[[7],[3,'info']],[3,'speedUpPack']])
Z([3,'cp-btn'])
Z([[2,'==='],[[7],[3,'type']],[1,0]])
Z([3,'cp-stamp-img'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,1]],[1,'https://p0.meituan.net/travelcube/7567eb6df6f884e9f7c5858f16bd50cb6791.png'],[1,'https://p1.meituan.net/travelcube/793326827adb6abe1df39041f684cdaf6589.png']])
Z([[6],[[7],[3,'info']],[3,'vdescription']])
Z([3,'dropVD'])
Z([3,'vd-view'])
Z([a,[3,'arrow '],[[2,'?:'],[[7],[3,'isVDDrop']],[1,''],[1,'up']]])
Z([3,'https://p1.meituan.net/travelcube/de16c68842b8cd617ead7184a4e6fe44437.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_1=true;
var x=['./traffic-home/components/couponItem/couponItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_1_1()
var fE=_n('view')
_rz(z,fE,'class',0,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',2,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,3,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(hG,oH)
var lK=_n('view')
_rz(z,lK,'class',5,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,6,e,s,gg)){aL.wxVkey=1
}
else{aL.wxVkey=2
var tM=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
_(hG,lK)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
var eN=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var bO=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(eN,bO)
_(cF,eN)
}
cF.wxXCkey=1
cF.wxXCkey=3
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/couponItem/couponItem.wxml'] = [$gwx86_XC_1, './traffic-home/components/couponItem/couponItem.wxml'];else __wxAppCode__['traffic-home/components/couponItem/couponItem.wxml'] = $gwx86_XC_1( './traffic-home/components/couponItem/couponItem.wxml' );
	;__wxRoute = "traffic-home/components/couponItem/couponItem";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/components/couponItem/couponItem.js";define("traffic-home/components/couponItem/couponItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../common/route"),e=t(require("./lxstat")),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});Component({properties:{info:{type:Object,value:{}},type:{type:Number,value:0},fromPage:{type:String,value:""}},attached:function(){this.data.info&&this.data.info.vdescription&&this.setData({vdList:this.data.info.vdescription.split("\n")})},data:{DATA_TYPE:{0:"availableList",1:"usedList",2:"unAvailableList"},vdList:[],isVDDrop:!1},methods:{toUse:function(){"kxmb_wx_h5"===this.data.fromPage?a.navigateBack():this.data.info&&this.data.info.useMiniApp&&this.data.info.miniAppToUseUrl?(0,i.jumpHandler)({jumpUrl:this.data.info.miniAppToUseUrl}):a.showModal({title:"提示",content:"请前往美团APP使用该优惠券～",showCancel:!1,confirmText:"知道了",success:function(){return null}}),e.default.useClick(this.data.info.business)},dropVD:function(){var t=this.data.isVDDrop;this.setData({isVDDrop:!t}),this.data.isVDDrop&&e.default.detaileClick(this.data.info.business)}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/components/couponItem/couponItem.js'});require("traffic-home/components/couponItem/couponItem.js");$gwx86_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_2 || [];
function gz$gwx86_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchtouchmove'])
Z([3,'half-modal'])
Z([a,[3,'half-modal-view '],[[2,'?:'],[[7],[3,'isShow']],[1,''],[1,'half-modal-view-animation']]])
Z([[6],[[7],[3,'modalData']],[3,'showCloseBtn']])
Z([3,'hideModalHandler'])
Z([3,'half-modal-view-close'])
Z([3,'https://p0.meituan.net/travelcube/38d3f9637ec07438cd65d4de4c4323961719.png'])
Z([a,[3,'half-modal-view-button-list '],[[2,'?:'],[[7],[3,'isIPX']],[1,'feed-bottom-view-IPX'],[1,'feed-bottom-view']]])
Z([[6],[[7],[3,'modalData']],[3,'leftBtnText']])
Z([[6],[[7],[3,'modalData']],[3,'rightBtnText']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_2=true;
var x=['./traffic-home/components/half-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_2_1()
var xQ=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',2,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,3,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'image',['catchtap',4,'class',1,'src',2],[],e,s,gg)
_(fS,cT)
}
var hU=_n('slot')
_(oR,hU)
var oV=_n('view')
_rz(z,oV,'class',7,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,8,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,9,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(oR,oV)
fS.wxXCkey=1
fS.wxXCkey=3
_(xQ,oR)
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/half-modal/index.wxml'] = [$gwx86_XC_2, './traffic-home/components/half-modal/index.wxml'];else __wxAppCode__['traffic-home/components/half-modal/index.wxml'] = $gwx86_XC_2( './traffic-home/components/half-modal/index.wxml' );
	;__wxRoute = "traffic-home/components/half-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/components/half-modal/index.js";define("traffic-home/components/half-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../common/iphonex");Component({externalClasses:["container-class"],properties:{modalData:{type:Object,value:{}}},options:{multipleSlots:!0},data:{isIPX:t,isShow:!1},observers:{"modalData.isShow":function(t){this.setData({isShow:t})}},methods:{catchtouchmove:function(){},leftBtnHandler:function(){this.triggerEvent("leftbtnhandler",{},{})},rightBtnHandler:function(){this.data.modalData.isTips?this.hideModalHandler():this.triggerEvent("rightbtnhandler",{},{})},hideModalHandler:function(){this.data.modalData.isCatchClose?this.triggerEvent("hideModalHandler",{},{}):this.setData({isShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/components/half-modal/index.js'});require("traffic-home/components/half-modal/index.js");$gwx86_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_3 || [];
function gz$gwx86_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bottomIcons']])
Z([3,'index'])
Z([3,'jumpTab'])
Z([3,'tab-container'])
Z([[7],[3,'item']])
Z([3,'tab-icon'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'iconId']],[[7],[3,'currentId']]],[[6],[[7],[3,'item']],[3,'iconChooseImageUrl']],[[6],[[7],[3,'item']],[3,'iconImageUrl']]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_3=true;
var x=['./traffic-home/components/switch-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_3_1()
var aZ=_v()
_(r,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'view',['bind:tap',2,'class',1,'data-info',2],[],b3,e2,gg)
var f7=_mz(z,'image',['class',5,'src',1],[],b3,e2,gg)
_(o6,f7)
_(o4,o6)
return o4
}
aZ.wxXCkey=4
_2z(z,0,t1,e,s,gg,aZ,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = [$gwx86_XC_3, './traffic-home/components/switch-tab/index.wxml'];else __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = $gwx86_XC_3( './traffic-home/components/switch-tab/index.wxml' );
	;__wxRoute = "traffic-home/components/switch-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/components/switch-tab/index.js";define("traffic-home/components/switch-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../common/route"),a=require("../../common/account"),u=r(require("../../pages/index/lxstat")),o=require("../../common/iphonex"),c=[20001,20002];Component({properties:{bottomIcons:{type:Array,value:[]},currentId:{type:Number,value:20001}},data:{isIPhoneX:o},methods:{jumpTab:(e=n(t().mark((function e(r){var n,o,s,d,p;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(n=r.currentTarget.dataset.info)||n.iconId!==this.data.currentId){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,a.getMtUser)();case 5:if(o=e.sent,!n||!n.isLogin||o.userId){e.next=9;break}return getApp().login(),e.abrupt("return");case 9:n&&n.iconRedirectUrl&&(s=n.iconRedirectUrl.indexOf("?")>-1?"&":"?",d=n.iconRedirectUrl+s+"iconId="+n.iconId,p=c.indexOf(n.iconId)>=0,(0,i.jumpHandler)({jumpUrl:d,redirect:p})),n.iconName&&20001===this.data.currentId&&u.default.bottomClick(n.iconName);case 11:case"end":return e.stop()}}),e,this)}))),function(r){return e.apply(this,arguments)})}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/components/switch-tab/index.js'});require("traffic-home/components/switch-tab/index.js");$gwx86_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_4 || [];
function gz$gwx86_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'needSuggests']])
Z([3,'search flex'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/travelcube/9162a153e9a801a6929a2f22788660c4399.png'])
Z([[7],[3,'inputValue']])
Z([3,'clear'])
Z([3,'close-icon'])
Z(z[2])
Z([3,'https://p1.meituan.net/travelcube/df697c40dfe218771c4ff50cd5a8ddec508.png'])
Z([[2,'&&'],[[7],[3,'showSuggests']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'flight']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'flight_country']]]])
Z([[2,'!'],[[6],[[7],[3,'resultcontent']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'showSuggests']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train']]])
Z([3,'page suggests'])
Z([3,'city-body'])
Z([3,'true'])
Z([[7],[3,'resultcontent']])
Z([3,'index'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'tag']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]]],[1,'padding-list-content'],[1,'list-content']])
Z([3,'pickSuggest'])
Z([3,'result-item'])
Z([[7],[3,'item']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'style']],[3,'fontColor']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]])
Z([3,'idx'])
Z([3,'childListItem'])
Z([[6],[[7],[3,'item']],[3,'childList']])
Z(z[23])
Z(z[18])
Z([3,'child-list-item'])
Z([[7],[3,'childListItem']])
Z([3,'icon-zhuanzhe'])
Z([3,'https://p0.meituan.net/travelcube/97cde4615e159afc97e9e3cfea197840281.png'])
Z([[6],[[6],[[7],[3,'childListItem']],[3,'display']],[1,0]])
Z(z[10])
Z(z[13])
Z(z[14])
Z([3,'100%'])
Z([3,'400'])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z(z[14])
Z([[6],[[7],[3,'recentList']],[3,'length']])
Z([3,'city'])
Z([[7],[3,'recentList']])
Z([3,'id'])
Z([3,'pickCity'])
Z([3,'city-hot-item'])
Z([[6],[[7],[3,'city']],[3,'code']])
Z([[6],[[7],[3,'city']],[3,'id']])
Z([[6],[[7],[3,'city']],[3,'keyword']])
Z([[6],[[7],[3,'city']],[3,'name']])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'history']])
Z([[6],[[7],[3,'city']],[3,'isLocal']])
Z([3,'local-icon'])
Z([3,'scallToFill'])
Z([3,'https://p0.meituan.net/travelcube/6f7ab9f95400406ed07bdacbeaccbb7f391.png'])
Z([[6],[[7],[3,'historyList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_4=true;
var x=['./traffic-home/pages/city/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_4_1()
var h9=_v()
_(r,h9)
if(_oz(z,0,e,s,gg)){h9.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',1,e,s,gg)
var aDB=_mz(z,'image',['mode',2,'src',1],[],e,s,gg)
_(oBB,aDB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,4,e,s,gg)){lCB.wxVkey=1
var tEB=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var eFB=_mz(z,'image',['mode',7,'src',1],[],e,s,gg)
_(tEB,eFB)
_(lCB,tEB)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
_(h9,oBB)
}
var o0=_v()
_(r,o0)
if(_oz(z,9,e,s,gg)){o0.wxVkey=1
var bGB=_v()
_(o0,bGB)
if(_oz(z,10,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
}
var cAB=_v()
_(r,cAB)
if(_oz(z,11,e,s,gg)){cAB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',12,e,s,gg)
var oJB=_mz(z,'scroll-view',['class',13,'scrollY',1],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_n('view')
_rz(z,lQB,'class',17,oNB,hMB,gg)
var tSB=_mz(z,'view',['catchtap',18,'class',1,'data-city',2],[],oNB,hMB,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,21,oNB,hMB,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
_(lQB,tSB)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,22,oNB,hMB,gg)){aRB.wxVkey=1
var bUB=_v()
_(aRB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_mz(z,'view',['catchtap',27,'class',1,'data-city',2],[],oXB,xWB,gg)
var c3B=_mz(z,'image',['class',30,'src',1],[],oXB,xWB,gg)
_(h1B,c3B)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,32,oXB,xWB,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=4
_2z(z,25,oVB,oNB,hMB,gg,bUB,'childListItem','idx','idx')
}
aRB.wxXCkey=1
aRB.wxXCkey=3
_(cOB,lQB)
return cOB
}
fKB.wxXCkey=4
_2z(z,15,cLB,e,s,gg,fKB,'item','index','index')
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,33,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
_(cAB,oHB)
}
var o4B=_mz(z,'scroll-view',['class',34,'enableBackToTop',1,'height',2,'lowerThreshold',3,'scrollIntoView',4,'scrollTop',5,'scrollY',6],[],e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,41,e,s,gg)){l5B.wxVkey=1
var t7B=_v()
_(l5B,t7B)
var e8B=function(o0B,b9B,xAC,gg){
var fCC=_mz(z,'view',['catchtap',45,'class',1,'data-code',2,'data-id',3,'data-keyword',4,'data-name',5,'data-type',6],[],o0B,b9B,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,52,o0B,b9B,gg)){cDC.wxVkey=1
var hEC=_mz(z,'image',['class',53,'model',1,'src',2],[],o0B,b9B,gg)
_(cDC,hEC)
}
cDC.wxXCkey=1
cDC.wxXCkey=3
_(xAC,fCC)
return xAC
}
t7B.wxXCkey=4
_2z(z,43,e8B,e,s,gg,t7B,'city','index','id')
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,56,e,s,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
l5B.wxXCkey=3
a6B.wxXCkey=1
_(r,o4B)
h9.wxXCkey=1
h9.wxXCkey=3
o0.wxXCkey=1
cAB.wxXCkey=1
cAB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/city/city.wxml'] = [$gwx86_XC_4, './traffic-home/pages/city/city.wxml'];else __wxAppCode__['traffic-home/pages/city/city.wxml'] = $gwx86_XC_4( './traffic-home/pages/city/city.wxml' );
	;__wxRoute = "traffic-home/pages/city/city";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/city/city.js";define("traffic-home/pages/city/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("city.api")),i=t(require("../../common/storage")),a=t(require("./lxstat")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,r="flight_country";s({data:{searchInputHolderStyle:"color: #b2b2b2;",cityList:[],cityKeys:[],recentList:[],hotList:[],suggests:[],needSuggests:!0,showSuggests:!1,locate:null,searchTime:Date.now(),toView:"",scrollTop:0,inputValue:"",options:{},historyList:[],cityTypeEnum:{search:"search",history:"recent",hot:"hot",other:"other"}},onLoad:function(t){n.hideShareMenu();var e=t.placeholder,i=t.channel;e||(t.placeholder={train:"中文或者首字母",flight:"搜索"}[i]||"搜索"),this.setData({options:t,needSuggests:!0}),i===r?this.queryNationalList(t):this.getCitys(t),a.default.pv(i)},queryNationalList:function(t){var i={};t&&decodeURIComponent(t.filterNationalCode).split(",").forEach((function(t){i[t]=1}));var a=this,n=function(t){return{name:t.n,code:t.c,pinyin:t.p}},s=function(t){return t&&1!==i[t.c]};e.default.getNationalList().then((function(t){if(t&&t.CAHR){var e=Object.keys(t.CAHR).filter((function(e){return t.CAHR[e]})).sort().map((function(e){return{group:e,values:t.CAHR[e].filter(s).map(n)}})),i=t.HOTCITY&&t.HOTCITY.filter(s).map(n);a.setData({cityList:e,hotList:i})}}))},clear:function(){this.setData({inputValue:"",showSuggests:!1})},pickCity:function(t){var e=t.currentTarget.dataset,i=e.id,n=void 0===i?"":i,s=e.keyword,r=void 0===s?"":s,c=e.name,o=void 0===c?"":c,u=e.code,h=void 0===u?"":u,d=e.type;this.savePick({id:n,name:o,code:h,keyword:r});var l=this.data.options.channel;d===this.data.cityTypeEnum.history?a.default.historyCityClick(l,o):d===this.data.cityTypeEnum.hot?a.default.hotCityClick(l,o):a.default.otherCityClick(l,o)},pickSuggest:function(t){var e=this,i=e.data.options.channel;if("train"===i){var a=t.currentTarget.dataset.city,n=e.data.inputValue,s=a||{},c=s.id,o=s.name,u=s.code;if(!u)return;e.savePick({id:c,name:o,code:u,keyword:n})}else if("flight"===i||i===r){var h=t.currentTarget.dataset.idx,d=e.data,l=d.suggests,g=d.inputValue,f=l&&l[h]||{},p=f.id,y=f.name,v=f.code;e.savePick({id:p,name:y,code:v,keyword:g})}},pickRoute:function(t){var e=t.currentTarget.dataset.route,a=this.data.options.channel;i.default.set("city.home.".concat(a),e),"train"===a&&i.default.set("city.".concat(a),e),n.navigateBack()},savePick:function(t){var e=this.data,a=e.recentList,s=e.options,c=s.channel,o=s.type;t.id=String(t.id);var u=t;if(c!==r&&((u=i.default.get("city.home.".concat(c),"Object")||{})[o]=t,i.default.set("city.home.".concat(c),u),"train"===c&&i.default.set("city.".concat(c),u),a[0]&&a[0].isLocal&&a.shift(),a=this.addRecentCity(a,t),i.default.set("rencentCity.".concat(c),a)),"function"==typeof this.getOpenerEventChannel){var h=this.getOpenerEventChannel();h&&"function"==typeof h.emit&&h.emit("acceptDataFromOpenedPage",{data:Object.assign({},u)})}n.navigateBack()},addRecentCity:function(t,e){var i=e.id,a=e.code;if(!i&&!a)return t;var n=[e];return t.forEach((function(t){(i&&i!==t.id||a&&a!==t.code)&&n.push(t)})),n},getCitys:function(t){var a=this,n=t.id,s=t.keyword,r=void 0===s?"":s,c=t.name,o=void 0===c?"":c,u=t.channel,h=getApp().$locate||{};e.default.getCities(u).then((function(t){var e=t.cityList,s=t.hotcity,c=[];e.forEach((function(t){c.push(t.group),t.values.forEach((function(t){t.code&&t.name===h.name&&(h.code=t.code)}))}));var d=[],l=[];try{d=i.default.get("rencentCity.".concat(u),"Object")||[],d=(d=a.addRecentCity(d,{id:h.id,name:h.name,code:h.code,isLocal:!0})).slice(0,6),"train"===u&&(l=(i.default.get("train/historyRoutes","Object")||[]).slice(0,6))}catch(t){}a.setData({id:n,name:o,inputValue:r,cityList:e,cityKeys:c,locate:h,recentList:d,hotList:s,historyList:l})})).catch((function(){}))},search:function(t){var i=this,a=i.data,n=a.searchTime,s=a.options.channel,c=t.detail.value||"",o=Date.now();if(o-n<300)return c;if(!c)return this.setData({suggests:[],resultcontent:[],showSuggests:!1}),c;i.setData({searchTime:o,inputValue:c});var u=function(t){var e=[];e="train"===s?t.map((function(t){return Object.assign({},t,{display:i.highLight(t.display,t.highlight||{start:0,length:0},s),childList:(t.childList||[]).map((function(t){return t.display=i.highLight(t.display,t.highlight||{start:0,length:0},s),t}))})})):t.map((function(t){return i.highLight(t.name,c,s)})),i.setData({suggests:t,resultcontent:e,showSuggests:!0})};s===r?u(e.default.getNationalSuggest(c,s,i.data.cityList)):e.default.suggests({keyword:c,channel:s}).then(u).catch((function(){}))},highLight:function(t,e,i){var a=[];if("train"===i){var n=t.substring(0,e.start)+"%%"+t.substring(e.start,e.start+e.length)+"%%"+t.substring(e.start+e.length,t.length);a=n.split("%%").map((function(i){return{text:i,highlight:i===t.substring(e.start,e.start+e.length)}})).filter((function(t){return t.text}))}else t.toString().toLowerCase().split(e.toLowerCase()).forEach((function(i){i.length?a.push({str:i}):(t===e&&(a.length=0),a.push({str:e,cls:"red"}))}));return a},scrollToMe:function(t){var e=t.currentTarget.dataset.group;this.setData({toView:e})},handleInputfocus:function(){var t=this.data.options.channel;a.default.searchInputClick(t)}});
},{isPage:true,isComponent:true,currentFile:'traffic-home/pages/city/city.js'});require("traffic-home/pages/city/city.js");$gwx86_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_5 || [];
function gz$gwx86_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupons-container'])
Z([[7],[3,'navList']])
Z([3,'index'])
Z([3,'checkSubTab'])
Z([a,[3,'sub-tab-item '],[[2,'?:'],[[2,'=='],[[7],[3,'activeType']],[[6],[[7],[3,'item']],[3,'type']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'count']],[1,0]])
Z([3,'changeSwiper'])
Z([3,'swiper-view'])
Z([[7],[3,'current']])
Z([3,'200'])
Z(z[1])
Z(z[2])
Z([3,'handleScroll'])
Z([3,'loadCoupons'])
Z([3,'swiper-item'])
Z([a,[3,'scroll-'],z[5]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'swiperData']],[3,'length']],[1,0]])
Z([3,'s-v'])
Z([3,'sIndex'])
Z([3,'it'])
Z([[6],[[7],[3,'item']],[3,'swiperData']])
Z(z[20])
Z([[7],[3,'fromPage']])
Z([[7],[3,'it']])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'complete']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'complete']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'count']],[1,0]],[[2,'=='],[[7],[3,'isLoading']],[1,false]]])
Z([3,'e-page-container'])
Z([[2,'!'],[[7],[3,'isError']]])
Z([3,'empty-image'])
Z([3,'https://p0.meituan.net/travelcube/5333ea24b65195bd1e34377d74f13ba737084.png'])
Z([3,'error-image'])
Z([3,'https://p1.meituan.net/travelcube/a1776305d17478e76520d934e834c5a830787.png'])
Z([[2,'!=='],[[7],[3,'fromPage']],[[7],[3,'fromPageTypeH5']]])
Z([[7],[3,'bottomTabs']])
Z([3,'20002'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_5=true;
var x=['./traffic-home/pages/coupon/coupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_5_1()
var cGC=_n('view')
_rz(z,cGC,'class',0,e,s,gg)
var lIC=_v()
_(cGC,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-tab',3],[],eLC,tKC,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,7,eLC,tKC,gg)){oPC.wxVkey=1
}
oPC.wxXCkey=1
_(bMC,xOC)
return bMC
}
lIC.wxXCkey=2
_2z(z,1,aJC,e,s,gg,lIC,'item','index','index')
var fQC=_mz(z,'swiper',['bindchange',8,'class',1,'current',2,'duration',3],[],e,s,gg)
var cRC=_v()
_(fQC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',14,'bindscrolltolower',1,'class',2,'id',3],[],cUC,oTC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,18,cUC,oTC,gg)){tYC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',19,cUC,oTC,gg)
var o4C=_v()
_(b1C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_mz(z,'couponItem',['fromPage',24,'info',1,'type',2],[],h7C,c6C,gg)
_(o8C,o0C)
return o8C
}
o4C.wxXCkey=4
_2z(z,22,f5C,cUC,oTC,gg,o4C,'it','sIndex','sIndex')
var o2C=_v()
_(b1C,o2C)
if(_oz(z,27,cUC,oTC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,28,cUC,oTC,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(tYC,b1C)
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,29,cUC,oTC,gg)){eZC.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',30,cUC,oTC,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,31,cUC,oTC,gg)){aBD.wxVkey=1
var tCD=_mz(z,'image',['class',32,'src',1],[],cUC,oTC,gg)
_(aBD,tCD)
}
else{aBD.wxVkey=2
var eDD=_mz(z,'image',['class',34,'src',1],[],cUC,oTC,gg)
_(aBD,eDD)
}
aBD.wxXCkey=1
aBD.wxXCkey=3
aBD.wxXCkey=3
_(eZC,lAD)
}
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=4
_2z(z,12,hSC,e,s,gg,cRC,'item','index','index')
_(cGC,fQC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,36,e,s,gg)){oHC.wxVkey=1
var bED=_mz(z,'switch-tab',['bottomIcons',37,'currentId',1],[],e,s,gg)
_(oHC,bED)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/coupon/coupons.wxml'] = [$gwx86_XC_5, './traffic-home/pages/coupon/coupons.wxml'];else __wxAppCode__['traffic-home/pages/coupon/coupons.wxml'] = $gwx86_XC_5( './traffic-home/pages/coupon/coupons.wxml' );
	;__wxRoute = "traffic-home/pages/coupon/coupons";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/coupon/coupons.js";define("traffic-home/pages/coupon/coupons.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/toConsumableArray"),i=a(require("../../common/utils")),s=t(require("../../common/request/request")),n=require("../index/bussiness"),r=t(require("./lxstat")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=(0,i.makeEnum)({0:"availableList",1:"usedList",2:"unAvailableList"}),d={availableList:{currentPage:0,data:[]},usedList:{currentPage:0,data:[]},unAvailableList:{currentPage:0,data:[]}};u({data:{navList:[{type:"availableList",title:"待使用",index:0,subTitle:"",complete:!1,swiperData:[]},{type:"usedList",title:"已使用",index:1,subTitle:"",complete:!1,swiperData:[]},{type:"unAvailableList",title:"已失效",index:2,subTitle:"",complete:!1,swiperData:[]}],statusBarHeight:0,titleBarHeight:0,activeType:"availableList",current:0,isLoading:!1,isError:!1,bottomTabs:[],fromPage:"",fromPageTypeH5:"kxmb_wx_h5"},setNavHeight:function(){var t=o.getSystemInfoSync(),a=t.statusBarHeight,e=(t.screenWidth,o.getMenuButtonBoundingClientRect()),i=(e.width,e.height),s=(e.left,e.top);e.right;this.setData({statusBarHeight:a,titleBarHeight:i+2*(s-a)})},navigateBack:function(){"kxmb_wx_h5"===this.data.fromPage?o.navigateBack():o.redirectTo({url:"/traffic-home/pages/index/index"})},groupList:function(t,a){var e=0,i=[];return t.forEach((function(t,s){i[e]||(i[e]=[]),i[e].push(t),(s+1)%a==0&&e++})),i},getMineCoupons:function(){var t=this;this.setData({isLoading:!0});var a="Android"===i.default.getOS()?"android":"iphone";return(0,s.default)("trafficApi.coupop",{showLoading:!0,data:"kxmb_wx_h5"===this.data.fromPage?{src:"kxmb_wx_h5",fromid:"".concat("kxmb_wx_h5","_").concat(a)}:null}).then((function(a){a&&0===parseInt(a.status)&&a.data?(t.resDataAdapter(a.data),t.setData({isLoading:!1})):(t.resDataAdapter({}),t.setData({isError:!0,isLoading:!1}))})).catch((function(){o.hideLoading(),t.setData({isError:!0,isLoading:!1})}))},resDataAdapter:function(t){var a=t.availableList,e=void 0===a?[]:a,i=t.usedList,s=void 0===i?[]:i,n=t.unAvailableList,r=void 0===n?[]:n,o=this.data.navList;o[0].count=e.length,o[1].count=s.length,o[2].count=r.length,d.availableList.data=this.groupList(e,6),d.usedList.data=this.groupList(s,6),d.unAvailableList.data=this.groupList(r,6),o[0].swiperData=d.availableList.data[0],o[1].swiperData=d.usedList.data[0],o[2].swiperData=d.unAvailableList.data[0],d.availableList.data.length<=1&&(o[0].complete=!0),d.usedList.data.length<=1&&(o[1].complete=!0),d.unAvailableList.data.length<=1&&(o[2].complete=!0),this.setData({navList:o})},handleScroll:function(){},changeSwiper:function(t){var a=t.detail.current,e=this.data.navList;this.setData({activeType:e[a].type})},allowLoad:!0,loadCoupons:function(){var t=this;if(!1!==this.allowLoad){this.allowLoad=!1;var a,i=this.data,s=i.activeType,n=i.navList,r=++d[s].currentPage;if(r<d[s].data.length)(a=n[l[s]].swiperData).push.apply(a,e(d[s].data[r]));else n[l[s]].complete=!0;this.setData({navList:n}),setTimeout((function(){t.allowLoad=!0}),500)}},checkSubTab:function(t){var a=t.currentTarget.dataset,e=a.index,i=a.tab;this.setData({activeType:i,current:e}),this.data.navList[e]&&r.default.tabClick(this.data.navList[e].title)},handleErrBtn:function(){this.getMineCoupons()},onLoad:function(t){r.default.couponPV(),this.setNavHeight();var a=o.getStorageSync("/traffic/bottom-tabs");this.setData({bottomTabs:a||n.defaultTabs,fromPage:t&&t.fromPage})},onShow:function(){this.getMineCoupons(),Object.keys(d).forEach((function(t){d[t].currentPage=0}))},onReady:function(){}});
},{isPage:true,isComponent:true,currentFile:'traffic-home/pages/coupon/coupons.js'});require("traffic-home/pages/coupon/coupons.js");$gwx86_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_6 || [];
function gz$gwx86_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-default'])
Z([3,'item'])
Z([[7],[3,'toolBoxList']])
Z([3,'id'])
Z([3,'clickImage'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'toolBoxList']],[3,'length']],[1,2]],[1,'twoToolBox'],[1,'threeToolBox']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'needLogin']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[6],[[7],[3,'item']],[3,'redirectUrl']])
Z([3,'image'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z([[2,'>'],[[6],[[7],[3,'salesSpecialAreaList']],[3,'length']],[1,0]])
Z([3,'clickBottomImage'])
Z([3,'specialArea'])
Z([[6],[[6],[[7],[3,'salesSpecialAreaList']],[1,0]],[3,'needLogin']])
Z([[6],[[6],[[7],[3,'salesSpecialAreaList']],[1,0]],[3,'redirectUrl']])
Z(z[11])
Z([[6],[[6],[[7],[3,'salesSpecialAreaList']],[1,0]],[3,'imageUrl']])
Z([3,'width: 100%; border-radius: 26rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_6=true;
var x=['./traffic-home/pages/index/components/activity-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_6_1()
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var fID=_v()
_(xGD,fID)
var cJD=function(oLD,hKD,cMD,gg){
var lOD=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-login',3,'data-title',4,'data-url',5],[],oLD,hKD,gg)
var aPD=_mz(z,'image',['class',10,'mode',1,'src',2],[],oLD,hKD,gg)
_(lOD,aPD)
_(cMD,lOD)
return cMD
}
fID.wxXCkey=4
_2z(z,2,cJD,e,s,gg,fID,'item','index','id')
var oHD=_v()
_(xGD,oHD)
if(_oz(z,13,e,s,gg)){oHD.wxVkey=1
var tQD=_mz(z,'view',['bindtap',14,'class',1,'data-login',2,'data-url',3],[],e,s,gg)
var eRD=_mz(z,'image',['mode',18,'src',1,'style',2],[],e,s,gg)
_(tQD,eRD)
_(oHD,tQD)
}
oHD.wxXCkey=1
oHD.wxXCkey=3
_(r,xGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/activity-area/index.wxml'] = [$gwx86_XC_6, './traffic-home/pages/index/components/activity-area/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/activity-area/index.wxml'] = $gwx86_XC_6( './traffic-home/pages/index/components/activity-area/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/activity-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/activity-area/index.js";define("traffic-home/pages/index/components/activity-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../common/account"),a=require("../../../../common/route"),u=e(require("../../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),s=e(require("../../lxstat")),o=require("../../../../config/webviewConfig");Component({properties:{toolBoxList:{type:Array,value:[]},salesSpecialAreaList:{type:Array,value:[]}},attached:function(){s.default.activityShow(),s.default.activityBottomShow()},methods:{clickImage:function(e){return n(r().mark((function t(){var n,o,c,l,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.currentTarget.dataset,o=n.url,c=n.index,l=n.title,!n.login){t.next=8;break}return t.next=4,(0,i.getMtUser)();case 4:if((p=t.sent)&&p.userId){t.next=8;break}return getApp().login(),t.abrupt("return");case 8:o&&((o.indexOf("train/mp-pages/pages/index")>=0||o.indexOf("train/pages/grab-index")>=0)&&u.default.emit("subscribe_tickets"),(0,i.getMtUser)().then((function(e){(0,a.jumpHandler)(Object.assign({jumpUrl:o},{uuid:e.uuid,token:e.token,userId:e.userId,originUrl:o}))}))),s.default.activityClick(c,l);case 10:case"end":return t.stop()}}),t)})))()},clickBottomImage:function(e){return n(r().mark((function n(){var u,c,l,p;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(u=e.currentTarget.dataset,c=u.url,!u.login){r.next=8;break}return r.next=4,(0,i.getMtUser)();case 4:if(r.sent.userId){r.next=8;break}return getApp().login(),r.abrupt("return");case 8:c&&(l=(0,o.getFilterFlagUrl)(c),p=(0,o.getFlags)(c),(0,i.getMtUser)().then((function(e){var r=t(t({uuid:e.uuid,token:e.token,userId:e.userId},p),{},{originUrl:c});(0,a.jumpHandler)(Object.assign({jumpUrl:l},r))}))),s.default.activityBottomClick();case 10:case"end":return r.stop()}}),n)})))()}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/activity-area/index.js'});require("traffic-home/pages/index/components/activity-area/index.js");$gwx86_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_7 || [];
function gz$gwx86_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'tipsInfo']],[3,'title']],[[2,'!'],[[7],[3,'closeTab']]]])
Z([3,'tip-container'])
Z([3,'tip-icon'])
Z([[2,'||'],[[6],[[7],[3,'tipsInfo']],[3,'icon']],[1,'https://p0.meituan.net/travelcube/05887c891f6bf2ffaf1dfdfa76ca6910815.png']])
Z([3,'tipsClick'])
Z([3,'tip-next'])
Z([[2,'?:'],[[6],[[7],[3,'tipsInfo']],[3,'canClose']],[1,'https://p0.meituan.net/travelcube/b2f5567c1b9b710b561bafee99a5ce33637.png'],[1,'https://p0.meituan.net/travelcube/f66c60641bc1f3ee6837b08ae3b6598b406.png']])
Z([3,'half-modal-external-class'])
Z([[7],[3,'tipModalData']])
Z([3,'tip-dialog'])
Z([1,true])
Z([3,'true'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_7=true;
var x=['./traffic-home/pages/index/components/business-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_7_1()
var oTD=_v()
_(r,oTD)
if(_oz(z,0,e,s,gg)){oTD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',1,e,s,gg)
var oVD=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(xUD,oVD)
var fWD=_mz(z,'image',['bind:tap',4,'class',1,'src',2],[],e,s,gg)
_(xUD,fWD)
_(oTD,xUD)
var cXD=_mz(z,'half-modal',['containerClass',7,'modalData',1],[],e,s,gg)
var hYD=_mz(z,'scroll-view',['class',9,'enableFlex',1,'scrollY',2,'throttle',3],[],e,s,gg)
_(cXD,hYD)
_(oTD,cXD)
}
oTD.wxXCkey=1
oTD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/business-tip/index.wxml'] = [$gwx86_XC_7, './traffic-home/pages/index/components/business-tip/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/business-tip/index.wxml'] = $gwx86_XC_7( './traffic-home/pages/index/components/business-tip/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/business-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/business-tip/index.js";define("traffic-home/pages/index/components/business-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../common/route"),i=require("../../bussiness"),s=t(require("../../lxstat")),a=require("../../../../common/iphonex");Component({properties:{tips:{type:Object,value:{}},business:{type:Number}},data:{isIPhoneX:a,tipModalData:{modalTitle:"通知",isShow:!1,showCloseBtn:!0},tipsInfo:{},closeTab:!1},attached:function(){this.detailTips(this.data.tips),this.data.business===i.BusinessType.TRAIN?s.default.trainTipsView():s.default.flightTipsView()},methods:{tipsClick:function(){this.data.tipsInfo.canClose?this.setData({closeTab:!0}):(this.setData({tipModalData:Object.assign(this.data.tipModalData,{isShow:!0})}),this.data.business===i.BusinessType.TRAIN?s.default.trainTipsClick():s.default.flightTipsClick())},jumpHandler:function(t){var i=t.currentTarget.dataset.info;i&&i.isUrl&&i.content&&(0,e.jumpHandler)({jumpUrl:i.content})},detailTips:function(t){var e=this,i=t,s=[];i.context&&i.context.length&&i.context.forEach((function(t){s.push(e.detailContent(t))})),this.setData({tipsInfo:Object.assign(t,{contents:s}),tipModalData:Object.assign(this.data.tipModalData,{isShow:!1})})},detailContent:function(t){for(var e=[],i=new RegExp("<(http|https)://.*?>","g"),s=0,a=0;a<100;a+=1){var n=i.exec(t);if(!(n&&n[0]&&n[0].length>2))break;var o=n[0].substring(1,n[0].length-1),r=t.substring(s,n.index);s=n.index+n[0].length,r&&e.push({content:r,isUrl:!1}),o&&e.push({content:o,isUrl:!0})}if(s<t.length){var l=t.substring(s,t.length);e.push({content:l,isUrl:!1})}return e}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/business-tip/index.js'});require("traffic-home/pages/index/components/business-tip/index.js");$gwx86_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_8 || [];
function gz$gwx86_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerList']],[[6],[[7],[3,'bannerList']],[3,'length']]])
Z([a,[3,'banner '],[[2,'?:'],[[7],[3,'iPhoneX']],[1,'iphonex'],[1,'']]])
Z([3,'true'])
Z([3,'swiperChange'])
Z([3,'item'])
Z([[7],[3,'bannerList']])
Z([3,'index'])
Z([3,'jump'])
Z([3,'swiper-item'])
Z([[7],[3,'item']])
Z([3,'bannerLoad'])
Z(z[9])
Z([3,'widthFix'])
Z([[2,'?:'],[[7],[3,'iPhoneX']],[[2,'||'],[[6],[[7],[3,'item']],[3,'imageUrlForIphoneX']],[[6],[[7],[3,'item']],[3,'imageUrl']]],[[6],[[7],[3,'item']],[3,'imageUrl']]])
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_8=true;
var x=['./traffic-home/pages/index/components/header-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_8_1()
var c1D=_v()
_(r,c1D)
if(_oz(z,0,e,s,gg)){c1D.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',1,e,s,gg)
var a4D=_mz(z,'swiper',['autoplay',2,'bindchange',1],[],e,s,gg)
var t5D=_v()
_(a4D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_mz(z,'view',['bind:tap',7,'class',1,'data-info',2],[],o8D,b7D,gg)
var cBE=_mz(z,'image',['bindload',10,'data-info',1,'mode',2,'src',3],[],o8D,b7D,gg)
_(fAE,cBE)
_(x9D,fAE)
return x9D
}
t5D.wxXCkey=4
_2z(z,5,e6D,e,s,gg,t5D,'item','index','index')
_(o2D,a4D)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,14,e,s,gg)){l3D.wxVkey=1
}
l3D.wxXCkey=1
_(c1D,o2D)
}
else{c1D.wxVkey=2
}
c1D.wxXCkey=1
c1D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/header-banner/index.wxml'] = [$gwx86_XC_8, './traffic-home/pages/index/components/header-banner/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/header-banner/index.wxml'] = $gwx86_XC_8( './traffic-home/pages/index/components/header-banner/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/header-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/header-banner/index.js";define("traffic-home/pages/index/components/header-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../common/route"),i=e(require("../../lxstat")),a=require("../../../../config/webviewConfig"),n=require("../../../../common/iphonex");Component({properties:{bannerList:{type:Array,value:[]}},data:{iPhoneX:n,current:0},methods:{jump:function(e){var n=e.currentTarget.dataset.info;if(n&&n.redirectUrl){var u=(0,a.getFilterFlagUrl)(n.redirectUrl),l=(0,a.getFlags)(n.redirectUrl);(0,t.jumpHandler)(r({originUrl:n.redirectUrl,jumpUrl:u},l))}i.default.bannerClick(n.activityId)},bannerLoad:function(e){var r=e.currentTarget.dataset.info;r&&i.default.bannerShow(r.activityId)},swiperChange:function(e){e.detail&&this.setData({current:e.detail.current})}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/header-banner/index.js'});require("traffic-home/pages/index/components/header-banner/index.js");$gwx86_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_9 || [];
function gz$gwx86_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pickDate'])
Z([a,[3,'search-dispatch-day '],[[2,'?:'],[[7],[3,'bottomLine']],[1,'bottom-line'],[1,'']]])
Z([[7],[3,'showLunar']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_9=true;
var x=['./traffic-home/pages/index/components/search-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_9_1()
var oDE=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,2,e,s,gg)){cEE.wxVkey=1
}
cEE.wxXCkey=1
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/search-calendar/index.wxml'] = [$gwx86_XC_9, './traffic-home/pages/index/components/search-calendar/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/search-calendar/index.wxml'] = $gwx86_XC_9( './traffic-home/pages/index/components/search-calendar/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/search-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/search-calendar/index.js";define("traffic-home/pages/index/components/search-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=t(require("./lunarUtil"));Component({properties:{startDate:{type:Object,value:{}},showLunar:{type:Boolean,value:!1},bottomLine:{type:Boolean,value:!1}},data:{lunarDay:""},attached:function(){this.data.showLunar&&this.data.startDate.customDay&&this.showLunarDay()},observers:{"showLunar, startDate":function(){this.data.showLunar&&this.data.startDate.customDay&&this.showLunarDay()}},methods:{pickDate:function(){this.triggerEvent("pickDate")},showLunarDay:function(){var t=this;return a(e().mark((function a(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.default&&(n=r.default.getLunarDay(new Date(t.data.startDate.customDay),"d"),t.setData({lunarDay:n}));case 1:case"end":return e.stop()}}),a)})))()}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/search-calendar/index.js'});require("traffic-home/pages/index/components/search-calendar/index.js");$gwx86_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_10 || [];
function gz$gwx86_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-city'])
Z([3,'swap-city-image'])
Z([[7],[3,'swapImage']])
Z([3,'swapCity'])
Z([a,[3,'swap-city '],[[2,'?:'],[[6],[[7],[3,'city']],[3,'isSwaping']],[1,'swap-city-rotate'],[1,'']]])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/02cc27e4d8c04effcfc968dea8d806e31773.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_10=true;
var x=['./traffic-home/pages/index/components/search-city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_10_1()
var lGE=_n('view')
_rz(z,lGE,'class',0,e,s,gg)
var aHE=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(lGE,aHE)
var tIE=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var eJE=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(tIE,eJE)
_(lGE,tIE)
_(r,lGE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/search-city/index.wxml'] = [$gwx86_XC_10, './traffic-home/pages/index/components/search-city/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/search-city/index.wxml'] = $gwx86_XC_10( './traffic-home/pages/index/components/search-city/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/search-city/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/search-city/index.js";define("traffic-home/pages/index/components/search-city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{city:{type:Object,value:{}},swapImage:{type:String,value:""}},data:{fromCity:"",toCity:""},observers:{city:function(t){var i="",y="";t&&t.fromCity&&t.fromCity.cityName&&(i=t.fromCity.cityName.length>6?t.fromCity.cityName.substring(0,5)+"...":t.fromCity.cityName),t&&t.toCity&&t.toCity.cityName&&(y=t.toCity.cityName.length>6?t.toCity.cityName.substring(0,5)+"...":t.toCity.cityName),this.setData({fromCity:i,toCity:y})}},methods:{pickCityFrom:function(){this.triggerEvent("pickCityFrom")},pickCityTo:function(){this.triggerEvent("pickCityTo")},swapCity:function(){this.triggerEvent("swapCity")}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/search-city/index.js'});require("traffic-home/pages/index/components/search-city/index.js");$gwx86_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_11 || [];
function gz$gwx86_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'searchHistory']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_11=true;
var x=['./traffic-home/pages/index/components/search-history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_11_1()
var oLE=_v()
_(r,oLE)
if(_oz(z,0,e,s,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/search-history/index.wxml'] = [$gwx86_XC_11, './traffic-home/pages/index/components/search-history/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/search-history/index.wxml'] = $gwx86_XC_11( './traffic-home/pages/index/components/search-history/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/search-history/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/search-history/index.js";define("traffic-home/pages/index/components/search-history/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{searchHistory:{type:Array,value:[]}},methods:{selectHistory:function(t){this.triggerEvent("selectHistory",t.currentTarget.dataset)},clearHistory:function(){this.triggerEvent("clearHistory")}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/search-history/index.js'});require("traffic-home/pages/index/components/search-history/index.js");$gwx86_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_12 || [];
function gz$gwx86_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'BUS']]])
Z([3,'business-card'])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([[7],[3,'startDate']])
Z([3,'clearHistory'])
Z([3,'selectHistory'])
Z([[7],[3,'searchHistory']])
Z([[7],[3,'dateRange']])
Z([3,'onDateSelect'])
Z([[7],[3,'calendarDays']])
Z([[7],[3,'calendarModalData']])
Z([1,true])
Z([[6],[[7],[3,'startDate']],[3,'customDay']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_12=true;
var x=['./traffic-home/pages/index/components/tab-bus/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_12_1()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
var fOE=_n('view')
_rz(z,fOE,'class',1,e,s,gg)
var cPE=_mz(z,'search-city',['bind:pickCityFrom',2,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(fOE,cPE)
var hQE=_mz(z,'search-calendar',['bind:pickDate',7,'startDate',1],[],e,s,gg)
_(fOE,hQE)
var oRE=_mz(z,'search-history',['bind:clearHistory',9,'bind:selectHistory',1,'searchHistory',2],[],e,s,gg)
_(fOE,oRE)
var cSE=_mz(z,'calendar',['avaliableDispatchDays',12,'bind:onDateSelect',1,'calendarDays',2,'calendarModalData',3,'completionMonth',4,'startDate',5],[],e,s,gg)
_(fOE,cSE)
_(oNE,fOE)
}
oNE.wxXCkey=1
oNE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-bus/index.wxml'] = [$gwx86_XC_12, './traffic-home/pages/index/components/tab-bus/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-bus/index.wxml'] = $gwx86_XC_12( './traffic-home/pages/index/components/tab-bus/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/tab-bus/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/tab-bus/index.js";define("traffic-home/pages/index/components/tab-bus/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../bussiness"),r=t(require("../../../../../npm/querystring/index.js")),s=t(require("../../../../common/utils")),n=t(require("../../../../common/storage")),c=t(require("../../../../common/request/request")),y=t(require("../../lxstat")),d=require("../../../../common/city"),C=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});Component({properties:{businessType:{type:Number}},data:{BusinessType:o.BusinessType,bussiness:"bus",dateRange:29,startDate:{},cityInfo:{fromCity:{cityName:"",cityCode:"",departureCityName:"",departureCityCode:"",departureStationName:"",departureStationCode:""},toCity:{cityName:"",cityCode:"",arrivalCityName:"",arrivalCityCode:"",arrivalStationName:"",arrivalStationCode:""},isSwaping:!1},calendarModalData:{modalTitle:"日历",isShow:!1,showCloseBtn:!0},calendarDays:[],searchHistory:[],swapImage:"https://p0.meituan.net/travelcube/a876f514eb21974da584834d86388dc91560.png",cityModalData:{modalTitle:"选择出发地",isShow:!1,showCloseBtn:!0},alphabetCity:[],clickCityFrom:!1,clickCityTo:!1,historyCount:6},attached:function(){this.getHomePage(),this.initSearchHistory(),this.initSearchInfo(),""===this.data.cityInfo.fromCity.cityName&&this.initLocalCity()},pageLifetimes:{show:function(){var t=C.getStorageSync("/bus/start-date");t&&this.setData({startDate:s.default.dateCustomFormat(t)})},hide:function(){this.switchTab()}},methods:{getHomePage:function(){var t=this,a={positionCity:this.data.cityInfo.cityName||""};return(0,c.default)("busApi.homePage",{data:a,showLoading:!1,showCodeError:!1}).then((function(a){var i=a&&a.data;i&&i.dateRange&&t.setData({dateRange:i.dateRange||29})})).catch((function(){}))},initSearchInfo:function(){var t=C.getStorageSync("/traffic/bus/current-search-bus"),a=this.getStartDate(),i=this.data.cityInfo;t&&(a=this.getStartDate(t.startDate),i={fromCity:t.fromCitySearch,toCity:t.toCitySearch,isSwaping:!1}),this.setData({cityInfo:Object.assign({},this.data.cityInfo,i),startDate:a})},initSearchHistory:function(){this.setData({searchHistory:o.Adapt.fetchHistory(this.data.bussiness)})},initLocalCity:function(){var t=this;return e(i().mark((function a(){var e,o,r;return i().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e=t,a.next=3,(0,d.getLocalCity)();case 3:o=a.sent,r={fromCity:{cityName:o&&o.city||"",cityCode:""}},e.setData({cityInfo:Object.assign({},e.data.cityInfo,r)});case 6:case"end":return a.stop()}}),a)})))()},switchTab:function(){this.setData({cityModalData:{modalTitle:"选择出发地",isShow:!1,showCloseBtn:!0},calendarModalData:{modalTitle:"日历",isShow:!1,showCloseBtn:!0}})},getStartDate:function(t){var a=new Date(s.default.formatTime(new Date)),i=t?new Date(t):a;return i=Math.max(i,a),i=s.default.formatTime(i),s.default.dateCustomFormat(i)},pickDate:function(){y.default.busDateClick(),this.setData({calendarModalData:Object.assign({},this.data.calendarModalData,{isShow:!0})}),this.getCalendarDay()},onDateSelect:function(t){var a=t.detail.date;a&&(a=s.default.formatTime(new Date(a)),this.setData({startDate:s.default.dateCustomFormat(a)}))},search:function(){if(this.validateSearch(this.data.cityInfo)){n.default.set("/traffic/bus/current-search-bus",{fromCitySearch:this.data.cityInfo.fromCity,toCitySearch:this.data.cityInfo.toCity,startDate:this.data.startDate.customDay}),n.default.set("/bus/start-date",this.data.startDate.customDay),n.default.set("date.bus",{}),n.default.set("/bus/city",{});var t={departureCityName:this.data.cityInfo.fromCity.departureCityName||this.data.cityInfo.fromCity.cityName,arrivalCityName:this.data.cityInfo.toCity.arrivalCityName||this.data.cityInfo.toCity.cityName,startDate:this.data.startDate.customDay,departureCityCode:this.data.cityInfo.fromCity.departureCityCode,departureStationName:this.data.cityInfo.fromCity.departureStationName,arrivalCityCode:this.data.cityInfo.toCity.arrivalCityCode,arrivalStationName:this.data.cityInfo.toCity.arrivalStationName,arrivalStationCode:this.data.cityInfo.toCity.arrivalStationCode};n.default.set("/traffic/default-business",o.BusinessType.BUS),this.setData({searchHistory:o.Adapt.storeHistroy(this.data.searchHistory,this.data.cityInfo,this.data.bussiness)}),C.navigateTo({url:"/bus-miniprogram/pages/list/index?"+r.default.stringify(t)}),y.default.busSearchClick()}},validateSearch:function(t){return t&&t.fromCity&&t.fromCity.cityName&&!!(t&&t.toCity&&t.toCity.cityName)||(C.showToast({title:"请选择城市",icon:"none"}),!1)},swapCity:function(){var t=this;t.setData({cityInfo:Object.assign({},t.data.cityInfo,{isSwaping:!0})}),setTimeout((function(){t.setData({cityInfo:{fromCity:t.data.cityInfo.toCity?{cityName:t.data.cityInfo.toCity.cityName,cityCode:t.data.cityInfo.toCity.cityCode,departureCityName:t.data.cityInfo.toCity.arrivalCityName,departureCityCode:t.data.cityInfo.toCity.arrivalCityCode,departureStationName:t.data.cityInfo.toCity.arrivalStationName,departureStationCode:t.data.cityInfo.toCity.arrivalStationCode}:t.data.cityInfo.toCity,toCity:t.data.cityInfo.fromCity?{cityName:t.data.cityInfo.fromCity.cityName,cityCode:t.data.cityInfo.fromCity.cityCode,arrivalCityName:t.data.cityInfo.fromCity.departureCityName,arrivalCityCode:t.data.cityInfo.fromCity.departureCityCode,arrivalStationName:t.data.cityInfo.fromCity.departureStationName,arrivalStationCode:t.data.cityInfo.fromCity.departureStationCode}:t.data.cityInfo.fromCity,isSwaping:!1}})}),250),y.default.busSwapClick()},clearHistory:function(){this.setData({searchHistory:[]}),o.Adapt.clearHistory(this.data.bussiness),y.default.busCleanClick()},selectHistory:function(t){var a=t.detail.index,i=this.data.searchHistory[a];this.setData({cityInfo:Object.assign({},this.data.cityInfo,i)}),this.search(),y.default.busHistoryClick()},pickCityFrom:function(){var t=this;y.default.busFromClick(),C.navigateTo({url:"/bus-miniprogram/pages/city/index?clickCityFrom=1&historyCount=6&hotCount=15",events:{onCitySelect:function(i){var e=i.city,o=i.station,r=t.data.cityInfo,s={cityName:o.stationName||e.cityName,cityCode:o.stationCode||e.cityCode,departureCityName:e.cityName,departureCityCode:e.cityCode,departureStationName:o.stationName,departureStationCode:o.stationCode};t.setData({cityInfo:Object.assign(r,{fromCity:a({},s)}),clickCityFrom:!0,clickCityTo:!1,historyCount:5})}}})},pickCityTo:function(){var t=this;y.default.busToClick(),C.navigateTo({url:"/bus-miniprogram/pages/city/index?clickCityFrom=0&historyCount=6&hotCount=15",events:{onCitySelect:function(i){var e=i.city,o=i.station,r=t.data.cityInfo,s={cityName:o.stationName||e.cityName,cityCode:o.stationCode||e.cityCode,arrivalCityName:e.cityName,arrivalCityCode:e.cityCode,arrivalStationName:o.stationName,arrivalStationCode:o.stationCode};t.setData({cityInfo:Object.assign(r,{toCity:a({},s)}),clickCityFrom:!1,clickCityTo:!0,historyCount:6})}}})},getCalendarDay:function(){var t=this;(0,c.default)("trainApi.holiday",{data:{}}).then((function(a){if(a&&a.data&&a.data&&a.data.dateList&&a.data.dateList.length){var i=a&&a.data,e=i&&i.dateList&&i.dateList.map((function(t){return{color:1===t.style?"rgba(0,0,0,0.84)":"#DA9900",date:t.date,topTip:1===t.style||2===t.style?t.icon:"",topColor:"#DA9900",content:t.holiday}}));t.setData({calendarDays:e})}})).catch((function(){}))},selectCity:function(t){var a=this.data,i=a.cityModalData,e=a.cityInfo;this.setData({cityModalData:Object.assign(i,{isShow:!1})});var o=t.detail;this.data.clickCityFrom?this.setData({cityInfo:Object.assign(e,{fromCity:{cityName:o.name,cityCode:o.cityCode}})}):this.setData({cityInfo:Object.assign(e,{toCity:{cityName:o.name,cityCode:o.cityCode}})})}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/tab-bus/index.js'});require("traffic-home/pages/index/components/tab-bus/index.js");$gwx86_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_13 || [];
function gz$gwx86_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'FLIGHT']]])
Z([3,'business-card'])
Z([[2,'&&'],[[7],[3,'tipsInfo']],[[6],[[7],[3,'tipsInfo']],[3,'title']]])
Z([[6],[[7],[3,'BusinessType']],[3,'FLIGHT']])
Z([[7],[3,'tipsInfo']])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([[7],[3,'startDate']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_13=true;
var x=['./traffic-home/pages/index/components/tab-flight/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_13_1()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
var aVE=_n('view')
_rz(z,aVE,'class',1,e,s,gg)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,2,e,s,gg)){tWE.wxVkey=1
var eXE=_mz(z,'business-tip',['business',3,'tips',1],[],e,s,gg)
_(tWE,eXE)
}
var bYE=_mz(z,'search-city',['bind:pickCityFrom',5,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(aVE,bYE)
var oZE=_mz(z,'search-calendar',['bind:pickDate',10,'startDate',1],[],e,s,gg)
_(aVE,oZE)
tWE.wxXCkey=1
tWE.wxXCkey=3
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-flight/index.wxml'] = [$gwx86_XC_13, './traffic-home/pages/index/components/tab-flight/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-flight/index.wxml'] = $gwx86_XC_13( './traffic-home/pages/index/components/tab-flight/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/tab-flight/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/tab-flight/index.js";define("traffic-home/pages/index/components/tab-flight/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=t(require("../../../../common/utils")),o=t(require("../../../../common/storage")),r=t(require("../../../../common/request/request")),n=require("../../../../common/city"),s=require("../../bussiness"),c=t(require("../../lxstat")),f=require("../../../../common/navigate"),m=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});Component({properties:{businessType:{type:Number}},data:{BusinessType:s.BusinessType,isPageShow:!1,bussiness:"flight",tipsInfo:{},startDate:{},cityInfo:{fromCity:{cityName:"",cityCode:""},toCity:{cityName:"",cityCode:""},isSwaping:!1},searchHistory:[],swapImage:"https://p0.meituan.net/travelcube/13cc071534219dd798fd709a17267f011351.png",commonInfo:{fromCityName:"",toCityName:""},navigateToWebFlightList:!1},attached:function(){this.getTipsInfo(),this.initSearchHistory(),this.initSearchInfo(),""===this.data.cityInfo.fromCity.cityName&&this.getRecommendCity(),this.fetchFlightListConfig()},pageLifetimes:{show:function(){if(this.data.isPageShow){var t=o.default.get("date.flight").chosenStart||"";this.setData({cityInfo:Object.assign({},this.data.cityInfo,s.Adapt.updateSelectedCity(this.data.bussiness)),startDate:t?i.default.dateCustomFormat(t.dateStr):this.data.startDate})}else this.setData({isPageShow:!0})},hide:function(){o.default.remove("date.flight"),s.Adapt.removeCity(this.data.bussiness)}},methods:{getTipsInfo:function(){var t=this;return(0,r.default)("flightApi.tips",{data:{version_name:"8.0"},showLoading:!1,showCodeError:!1}).then((function(e){var a=e&&e.data;a&&a.tip&&t.setData({tipsInfo:a.tip})})).catch((function(){}))},initSearchInfo:function(){var t=o.default.get("/flight/search-history")||"",e=this.getStartDate(t&&t.start_date||""),a={fromCity:{cityName:t.formAirportName||"",cityCode:t.fromAirportCode||""},toCity:{cityName:t.toAirportName||"",cityCode:t.toAirportCode||""},isSwaping:!1};this.setData({startDate:e,cityInfo:a})},initSearchHistory:function(){this.setData({searchHistory:s.Adapt.fetchHistory(this.data.bussiness)})},switchTab:function(){var t=s.Adapt.getCommonInfo();if(t&&(this.data.commonInfo.fromCityName!==t.fromCity.cityName||this.data.commonInfo.toCityName!==t.toCity.cityName)){var e=this.getStartDate(t.startDate&&t.startDate.customDay||"");this.setData({commonInfo:{fromCityName:t.fromCity.cityName,toCityName:t.toCity.cityName},startDate:e}),this.getRecommendCity(t.fromCity.cityName,0),this.getRecommendCity(t.toCity.cityName,1)}},getRecommendCity:function(){var t=arguments,i=this;return a(e().mark((function a(){var o,s,c,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=t.length>0&&void 0!==t[0]?t[0]:"",s=t.length>1&&void 0!==t[1]?t[1]:0,c=i,o){e.next=8;break}return e.next=6,(0,n.getLocalCity)();case 6:f=e.sent,o=f&&f.city||"";case 8:return e.abrupt("return",(0,r.default)("kuxunApi.getRecommendCitys",{data:{query:o},extraParam:{useSign:!0},showLoading:!1,showCodeError:!1}).then((function(t){var e=t&&t.data;if(e&&e.cities&&e.cities.length>0){var a=e.cities[0],i={};i=a.jichang&&a.jichang.length>0?{name:a.jichang[0].city,code:a.jichang[0].citycode}:{name:a.name,code:a.citycode},0==s?c.setData({cityInfo:Object.assign({},c.data.cityInfo,{fromCity:{cityName:i.name,cityCode:i.code}})}):c.setData({cityInfo:Object.assign({},c.data.cityInfo,{toCity:{cityName:i.name,cityCode:i.code}})})}})).catch((function(){})));case 9:case"end":return e.stop()}}),a)})))()},getStartDate:function(t){var e=new Date(i.default.formatTime(new Date)),a=t?new Date(t):e;return a=Math.max(a,e),a=i.default.formatTime(a),i.default.dateCustomFormat(a)},pickDate:function(){var t=this.data,e=t.startDate,a=t.cityInfo,i=e.customDay||"",o=a.fromCity.cityCode,r=a.toCity.cityCode;m.navigateTo({url:"/flight/platform/calendar/calendar?channel=flight&range=365&date=".concat(i,"&depart=").concat(o,"&arrive=").concat(r)}),c.default.flightDateClick()},swapCity:function(){var t=this;t.setData({cityInfo:Object.assign({},t.data.cityInfo,{isSwaping:!0})}),setTimeout((function(){t.setData({cityInfo:{fromCity:t.data.cityInfo.toCity,toCity:t.data.cityInfo.fromCity,isSwaping:!1}}),s.Adapt.saveCity(t.data.bussiness,t.data.cityInfo)}),250),c.default.flightSwapClick()},pickCityFrom:function(){s.Adapt.pickCityFrom(this.data.bussiness),c.default.flightFromClick()},pickCityTo:function(){s.Adapt.pickCityTo(this.data.bussiness),c.default.flightToClick()},search:function(){var t=this;return a(e().mark((function a(){var i,r,n,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.validateSearch(t.data.cityInfo)){e.next=2;break}return e.abrupt("return");case 2:i=t.data.startDate,r={date:i.customDay||"",formAirportName:t.data.cityInfo.fromCity.cityName,fromAirportCode:t.data.cityInfo.fromCity.cityCode,toAirportName:t.data.cityInfo.toCity.cityName,toAirportCode:t.data.cityInfo.toCity.cityCode,start_date:i.customDay},o.default.set("/flight/search-history",r),o.default.set("/traffic/default-business",s.BusinessType.FLIGHT),t.setData({searchHistory:s.Adapt.storeHistroy(t.data.searchHistory,t.data.cityInfo,t.data.bussiness),commonInfo:{fromCityName:t.data.cityInfo.fromCity.cityName,toCityName:t.data.cityInfo.toCity.cityName}}),s.Adapt.storeCommonInfo(t.data.cityInfo,t.data.startDate,s.SearchType.FLIGHT),c.default.flightSearchClick();try{t.data.navigateToWebFlightList?(n=r.date?new Date(r.date).getTime()/1e3:(new Date).getTime()/1e3,m={goDate:n,trafficsource:"_bhomecateall",departCode:r.fromAirportCode,arriveCode:r.toAirportCode,departCityName:r.formAirportName,arriveCityName:r.toAirportName,departPlace:"",departPlaceType:"0",arrivePlace:"",arrivePlaceType:"0",homePageFilterType:"[]",isFromN6:"1",mode:0,backDate:n},(0,f.navigateToFlightListWeb)(m)):t.navigateToFlightListWx(r)}catch(e){t.navigateToFlightListWx(r)}case 10:case"end":return e.stop()}}),a)})))()},navigateToFlightListWx:function(t){m.navigateTo({url:"/flight/pages/list/index?fromCity="+t.formAirportName+"&fromCityCode="+t.fromAirportCode+"&toCity="+t.toAirportName+"&toCityCode="+t.toAirportCode+"&startDate="+t.date})},fetchFlightListConfig:function(){var t=this;return a(e().mark((function a(){var i,o,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((i=getApp())&&i.HornLite&&i.getOpenId){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,e.next=6,i.getOpenId();case 6:return o=e.sent,e.next=9,i.HornLite.fetch("ftk_flight_mp_mrn2web",{openid:o});case 9:(r=e.sent)&&r.jumpToFlightlist&&t.setData({navigateToWebFlightList:!0}),e.next=15;break;case 13:e.prev=13,e.t0=e.catch(3);case 15:case"end":return e.stop()}}),a,null,[[3,13]])})))()},validateSearch:function(t){return t.fromCity.cityCode&&t.toCity.cityCode?t.fromCity.cityCode!==t.toCity.cityCode||(m.showToast({title:"出发到达城市不能相同",icon:"none"}),!1):(m.showToast({title:"请选择城市",icon:"none"}),!1)}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/tab-flight/index.js'});require("traffic-home/pages/index/components/tab-flight/index.js");$gwx86_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_14 || [];
function gz$gwx86_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]])
Z([3,'business-card'])
Z([[2,'&&'],[[7],[3,'tipsInfo']],[[6],[[7],[3,'tipsInfo']],[3,'title']]])
Z([[6],[[7],[3,'BusinessType']],[3,'TRAIN']])
Z([[7],[3,'tipsInfo']])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([1,true])
Z([[7],[3,'showChineseCalendar']])
Z([[7],[3,'startDate']])
Z([3,'search-option'])
Z([3,'selectTrainType'])
Z([3,'search-train-type'])
Z([3,'train-type-checkbox'])
Z([[2,'?:'],[[7],[3,'isHighSpeedRail']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z([3,'selectStudent'])
Z(z[16])
Z(z[17])
Z([[2,'?:'],[[7],[3,'isStudent']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z([3,'clearHistory'])
Z([3,'selectHistory'])
Z(z[3])
Z([[7],[3,'searchHistory']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_14=true;
var x=['./traffic-home/pages/index/components/tab-train/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_14_1()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_n('view')
_rz(z,f3E,'class',1,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,2,e,s,gg)){c4E.wxVkey=1
var h5E=_mz(z,'business-tip',['business',3,'tips',1],[],e,s,gg)
_(c4E,h5E)
}
var o6E=_mz(z,'search-city',['bind:pickCityFrom',5,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(f3E,o6E)
var c7E=_mz(z,'search-calendar',['bind:pickDate',10,'bottomLine',1,'showLunar',2,'startDate',3],[],e,s,gg)
_(f3E,c7E)
var o8E=_n('view')
_rz(z,o8E,'class',14,e,s,gg)
var l9E=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var a0E=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(l9E,a0E)
_(o8E,l9E)
var tAF=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var eBF=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(tAF,eBF)
_(o8E,tAF)
_(f3E,o8E)
var bCF=_mz(z,'search-history',['bind:clearHistory',23,'bind:selectHistory',1,'business',2,'searchHistory',3],[],e,s,gg)
_(f3E,bCF)
c4E.wxXCkey=1
c4E.wxXCkey=3
_(o2E,f3E)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = [$gwx86_XC_14, './traffic-home/pages/index/components/tab-train/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = $gwx86_XC_14( './traffic-home/pages/index/components/tab-train/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/tab-train/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/tab-train/index.js";define("traffic-home/pages/index/components/tab-train/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../@babel/runtime/helpers/Arrayincludes");var a,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../bussiness"),r=t(require("../../../../common/request/request")),o=t(require("../../../../common/utils")),c=t(require("../../../../common/storage")),d=t(require("./switches")),u=t(require("../../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),f=require("../../../../common/city"),y=t(require("../../lxstat")),h=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});Component({properties:{businessType:{type:Number}},data:{BusinessType:n.BusinessType,bussiness:"train",isPageShow:!1,tipsInfo:{},dayRange:15,startDate:{},showChineseCalendar:!1,currentDate:{},cityInfo:{fromCity:{cityName:"",cityCode:""},toCity:{cityName:"",cityCode:""},isSwaping:!1},isHighSpeedRail:!1,swapImage:"https://p1.meituan.net/travelcube/a346c38a8f786427b979c152cad2eca21530.png",searchHistory:[],commonInfo:{fromCityName:"",toCityName:""},isStudent:!1},attached:function(){this.initSearchHistory(),this.initSearchInfo(),this.getTipsInfo(),this.getSwitchInfo(),""===this.data.cityInfo.fromCity.cityName&&this.getRecommendCity(),this.subscribeOrderList()},detached:function(){this.unSubscribeOrderList()},pageLifetimes:{show:function(){if(this.data.isPageShow){var t=c.default.get("date.train").chosenStart||"",a=this.data.startDate;if(t)a=o.default.dateCustomFormat(t.dateStr);else{var e=c.default.get("/train/current-search")||"";e&&e.start_date&&this.data.currentDate!==e.start_date&&(a=this.getStartDate(e.start_date))}var i=this.data.cityInfo;i=Object.assign({},this.data.cityInfo,n.Adapt.updateSelectedCity(this.data.bussiness)),this.setData({cityInfo:i,startDate:a})}else this.setData({isPageShow:!0})},hide:function(){c.default.remove("date.train"),n.Adapt.removeCity(this.data.bussiness)}},methods:{getTipsInfo:function(){var t=this;return s(i().mark((function a(){return i().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.abrupt("return",(0,r.default)("trainApi.tips",{data:{version_name:"7.3.1",isFirst:!1,isStudent:!1,isPaperTicket:!1},showLoading:!1,showCodeError:!1}).then((function(a){var e=a&&a.data;e&&e.trainMessage&&t.setData({tipsInfo:e.trainMessage,showChineseCalendar:e.showChineseCalendar}),e&&c.default.set("train_show_chineses",e.showChineseCalendar||!1)})).catch((function(){})));case 1:case"end":return a.stop()}}),a)})))()},initSearchInfo:function(){var t=c.default.get("/train/current-search")||"",a=this.getStartDate(t&&t.start_date||""),e={fromCity:{cityName:t.from_station_name||"",cityCode:t.from_station_telecode||""},toCity:{cityName:t.to_station_name||"",cityCode:t.to_station_telecode||""},isSwaping:!1};this.setData({currentDate:t&&t.start_date||"",startDate:a,cityInfo:e})},initSearchHistory:function(){this.setData({searchHistory:n.Adapt.fetchHistory(this.data.bussiness)})},getStartDate:function(t){var a=new Date;a.setDate(a.getDate()+1),a=o.default.formatTime(a);var e=o.default.formatTime(new Date);return t&&e<t&&(a=t),o.default.dateCustomFormat(a)},switchTab:(a=s(i().mark((function t(){var a,e,s;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=n.Adapt.getCommonInfo()){t.next=3;break}return t.abrupt("return");case 3:if(this.data.commonInfo.fromCityName!==a.fromCity.cityName||this.data.commonInfo.toCityName!==a.toCity.cityName){t.next=5;break}return t.abrupt("return");case 5:e=this.getStartDate(a.startDate&&a.startDate.customDay||""),this.setData({commonInfo:{fromCityName:a.fromCity.cityName,toCityName:a.toCity.cityName},startDate:e}),s={fromDistinctName:a.fromCity.cityName,toDistinctName:a.toCity.cityName,searchDate:a.startDate.customDay,isFromStationSearchCity:!0,isToStationSearchCity:!0,searchType:a.searchType},this.getRecommendCity(s);case 9:case"end":return t.stop()}}),t,this)}))),function(){return a.apply(this,arguments)}),getRecommendCity:function(){var t=arguments,a=this;return s(i().mark((function s(){var n,o,c,d,u;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return n=t.length>0&&void 0!==t[0]?t[0]:{},o=a,i.next=4,(0,f.getCityInfo)();case 4:return c=i.sent,i.next=7,(0,f.getLocalCity)();case 7:return d=i.sent,u=e(e({},n),{},{homepageCityId:c&&c.id||0,locationCityId:d&&d.id||0}),i.abrupt("return",(0,r.default)("trainApi.getRecommendCitys",{data:u,showLoading:!1,showCodeError:!1}).then((function(t){var a=t&&t.data;if(a&&a.fromStation&&a.toStation&&a.fromStation.stationName&&a.toStation.stationName&&a.fromStation.stationCode&&a.toStation.stationCode&&(a.matchLocalCache&&(a.fromStation.stationName!==n.fromDistinctName||a.toStation.stationName!==n.toDistinctName)||!a.matchLocalCache)){var e={fromCity:{cityName:a.fromStation.stationName,cityCode:a.fromStation.stationCode},toCity:{cityName:a.toStation.stationName,cityCode:a.toStation.stationCode}};o.setData({cityInfo:Object.assign({},o.data.cityInfo,e)})}})).catch((function(){})));case 10:case"end":return i.stop()}}),s)})))()},getSwitchInfo:function(){var t=this;d.default.get(!0).then((function(a){a&&a.calendar&&a.calendar.calendarDay&&t.setData({dayRange:a.calendar.calendarDay+1})}))},pickDate:function(){var t=this.data.startDate&&this.data.startDate.customDay||"",a=this.data.dayRange||15;h.navigateTo({url:"/train/pages/calendar/calendar?channel=train&range=".concat(a,"&date=").concat(t)}),y.default.trainDateClick()},search:function(){if(this.validateSearch(this.data.cityInfo)){var t=this.data.startDate,a=this.data.isHighSpeedRail?"1":"0",e={from_station_name:this.data.cityInfo.fromCity.cityName,from_station_telecode:this.data.cityInfo.fromCity.cityCode,to_station_name:this.data.cityInfo.toCity.cityName,to_station_telecode:this.data.cityInfo.toCity.cityCode,start_date:t.customDay,train_type:a};c.default.set("/train/current-search",e),c.default.set("/traffic/default-business",n.BusinessType.TRAIN),this.setData({searchHistory:n.Adapt.storeHistroy(this.data.searchHistory,this.data.cityInfo,this.data.bussiness),commonInfo:{fromCityName:this.data.cityInfo.fromCity.cityName,toCityName:this.data.cityInfo.toCity.cityName}}),n.Adapt.storeCommonInfo(this.data.cityInfo,this.data.startDate,n.SearchType.TRAIN),h.navigateTo({url:"/train/pages/list/index?pagefrom=search&trainType=".concat(a,"&isStudent=").concat(this.data.isStudent)}),y.default.trainSearchClick(this.data.isStudent?1:0)}},validateSearch:function(t){return t.fromCity.cityCode&&t.toCity.cityCode?!(t.fromCity.cityCode===t.toCity.cityCode&&!["HMQ","SEQ"].includes(t.fromCity.cityCode))||(h.showToast({title:"出发到达城市不能相同",icon:"none"}),!1):(h.showToast({title:"请选择城市",icon:"none"}),!1)},selectStudent:function(){this.setData({isStudent:!this.data.isStudent}),y.default.trainStudentClick(this.data.isStudent?1:0)},selectTrainType:function(){this.setData({isHighSpeedRail:!this.data.isHighSpeedRail}),y.default.trainHighClick()},swapCity:function(){var t=this;t.setData({cityInfo:Object.assign({},t.data.cityInfo,{isSwaping:!0})}),setTimeout((function(){t.setData({cityInfo:{fromCity:t.data.cityInfo.toCity,toCity:t.data.cityInfo.fromCity,isSwaping:!1}}),n.Adapt.saveCity(t.data.bussiness,t.data.cityInfo)}),250),y.default.trainFromClick()},pickCityFrom:function(){n.Adapt.pickCityFrom(this.data.bussiness),y.default.trainToClick()},pickCityTo:function(){n.Adapt.pickCityTo(this.data.bussiness),y.default.trainSwapClick()},selectHistory:function(t){var a=t.detail.index,e=this.data.searchHistory[a];this.setData({cityInfo:Object.assign({},this.data.cityInfo,e)}),this.search(),y.default.trainHistoryClick()},clearHistory:function(){this.setData({searchHistory:[]}),n.Adapt.clearHistory(this.data.bussiness),y.default.trainCleanClick()},subscribeOrderList:function(){var t=this;u.default.on("subscribe_tickets",(function(){t.data.cityInfo&&c.default.set("subscribe_ticket_city",t.data.cityInfo)}))},unSubscribeOrderList:function(){u.default.off("subscribe_tickets",(function(){console.info("eventBus off")}))}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/tab-train/index.js'});require("traffic-home/pages/index/components/tab-train/index.js");$gwx86_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_15 || [];
function gz$gwx86_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'main'])
Z([[7],[3,'bannerList']])
Z([a,[3,'home '],[[2,'?:'],[[7],[3,'iPhoneX']],[1,'iphonex'],[1,'']]])
Z([[2,'!=='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'NONE']]])
Z([3,'business-tab'])
Z([3,'tabSelect'])
Z([a,[3,'tab-default '],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]],[1,'tab-select'],[1,'']]])
Z([[6],[[7],[3,'BusinessType']],[3,'TRAIN']])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]])
Z([3,'icon-select'])
Z([3,'../../assets/flight-tab.png'])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'FLIGHT']]])
Z([3,'flight-left'])
Z([3,'../../assets/flight-left.png'])
Z(z[6])
Z([a,z[7][1],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'FLIGHT']]],[1,'tab-select'],[1,'']]])
Z([[6],[[7],[3,'BusinessType']],[3,'FLIGHT']])
Z(z[12])
Z(z[10])
Z(z[11])
Z(z[9])
Z([3,'train-left'])
Z([3,'../../assets/flight-right.png'])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'BUS']]])
Z([3,'bus-right'])
Z(z[14])
Z(z[6])
Z([a,z[7][1],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'BUS']]],[1,'tab-select'],[1,'']]])
Z([[6],[[7],[3,'BusinessType']],[3,'BUS']])
Z(z[24])
Z(z[10])
Z(z[11])
Z(z[12])
Z([3,'flight-right'])
Z(z[23])
Z([[7],[3,'businessType']])
Z([3,'tab-train'])
Z(z[36])
Z([3,'tab-flight'])
Z(z[36])
Z([3,'tab-bus'])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'NONE']]])
Z([3,'widthFix'])
Z([3,'../../assets/home_tab_default.png'])
Z([3,'width: 100%'])
Z([[7],[3,'salesSpecialAreaList']])
Z([[7],[3,'toolBoxList']])
Z([[7],[3,'bottomTabs']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_15=true;
var x=['./traffic-home/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_15_1()
var xEF=_n('view')
_rz(z,xEF,'class',0,e,s,gg)
var oFF=_n('view')
_rz(z,oFF,'class',1,e,s,gg)
var fGF=_n('header-banner')
_rz(z,fGF,'bannerList',2,e,s,gg)
_(oFF,fGF)
var cHF=_n('view')
_rz(z,cHF,'class',3,e,s,gg)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,4,e,s,gg)){hIF.wxVkey=1
var cKF=_n('view')
_rz(z,cKF,'class',5,e,s,gg)
var oLF=_mz(z,'view',['bind:tap',6,'class',1,'data-type',2],[],e,s,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,9,e,s,gg)){lMF.wxVkey=1
var tOF=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(lMF,tOF)
}
var aNF=_v()
_(oLF,aNF)
if(_oz(z,12,e,s,gg)){aNF.wxVkey=1
var ePF=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(aNF,ePF)
}
lMF.wxXCkey=1
lMF.wxXCkey=3
aNF.wxXCkey=1
aNF.wxXCkey=3
_(cKF,oLF)
var bQF=_mz(z,'view',['bind:tap',15,'class',1,'data-type',2],[],e,s,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,18,e,s,gg)){oRF.wxVkey=1
var fUF=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(oRF,fUF)
}
var xSF=_v()
_(bQF,xSF)
if(_oz(z,21,e,s,gg)){xSF.wxVkey=1
var cVF=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(xSF,cVF)
}
var oTF=_v()
_(bQF,oTF)
if(_oz(z,24,e,s,gg)){oTF.wxVkey=1
var hWF=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(oTF,hWF)
}
oRF.wxXCkey=1
oRF.wxXCkey=3
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
_(cKF,bQF)
var oXF=_mz(z,'view',['bind:tap',27,'class',1,'data-type',2],[],e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,30,e,s,gg)){cYF.wxVkey=1
var l1F=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(cYF,l1F)
}
var oZF=_v()
_(oXF,oZF)
if(_oz(z,33,e,s,gg)){oZF.wxVkey=1
var a2F=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(oZF,a2F)
}
cYF.wxXCkey=1
cYF.wxXCkey=3
oZF.wxXCkey=1
oZF.wxXCkey=3
_(cKF,oXF)
_(hIF,cKF)
}
var t3F=_mz(z,'tab-train',['businessType',36,'id',1],[],e,s,gg)
_(cHF,t3F)
var e4F=_mz(z,'tab-flight',['businessType',38,'id',1],[],e,s,gg)
_(cHF,e4F)
var b5F=_mz(z,'tab-bus',['businessType',40,'id',1],[],e,s,gg)
_(cHF,b5F)
var oJF=_v()
_(cHF,oJF)
if(_oz(z,42,e,s,gg)){oJF.wxVkey=1
var o6F=_mz(z,'image',['mode',43,'src',1,'style',2],[],e,s,gg)
_(oJF,o6F)
}
var x7F=_mz(z,'activity-area',['salesSpecialAreaList',46,'toolBoxList',1],[],e,s,gg)
_(cHF,x7F)
hIF.wxXCkey=1
hIF.wxXCkey=3
oJF.wxXCkey=1
oJF.wxXCkey=3
_(oFF,cHF)
_(xEF,oFF)
var o8F=_n('switch-tab')
_rz(z,o8F,'bottomIcons',48,e,s,gg)
_(xEF,o8F)
_(r,xEF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/index.wxml'] = [$gwx86_XC_15, './traffic-home/pages/index/index.wxml'];else __wxAppCode__['traffic-home/pages/index/index.wxml'] = $gwx86_XC_15( './traffic-home/pages/index/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/index.js";define("traffic-home/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,s=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../common/city"),r=a(require("../../common/request/request")),o=require("./bussiness"),u=require("../../common/ab-strategy"),c=require("../../common/account"),d=a(require("../../common/storage")),b=a(require("./lxstat")),f=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1}),l=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,p=require("../../common/iphonex");l({data:{BusinessType:o.BusinessType,iPhoneX:p,bannerList:[],bottomTabs:[],businessType:o.BusinessType.NONE,toolBoxList:[],salesSpecialAreaList:[]},onLoad:function(t){t&&t.default?(this.setData({businessType:Number(t.default)}),b.default.indexPV(this.data.businessType)):this.getDefaultTab(),this.getBannerAndTabs(),this.getActivityInfo()},navigateBack:function(){(getCurrentPages()||[]).length<=1?f.switchTab({url:"/index/pages/mt/mt"}):f.navigateBack(),b.default.backClick()},headerTap:function(){},getDefaultTab:(e=i(s().mark((function t(){var e,a,i,n=this;return s().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,c.getMtUser)();case 2:(e=t.sent)&&e.userId?(a=this,(0,u.getABStrategy)(1805,e).then((function(t){if(t&&t.body&&t.body.tasks&&t.body.tasks.length){var s=t.body.tasks[0];if(s&&"A"===s.strategyKey){var i={userId:e.userId};f.request({url:"https://apitrain.meituan.com/transit/persona/predict/tripModeByUserId",data:i,success:function(t){a.data.businessType===o.BusinessType.NONE&&t&&t.data&&200===t.data.code&&t.data.data&&t.data.data.tripMode&&(a.setData({businessType:Number(t.data.data.tripMode)}),b.default.indexPV(a.data.businessType))}})}}})),setTimeout((function(){if(n.data.businessType===o.BusinessType.NONE){var t=f.getStorageSync("/traffic/default-business");n.setData({businessType:t||o.BusinessType.TRAIN}),b.default.indexPV(n.data.businessType)}}),500)):(i=f.getStorageSync("/traffic/default-business"),this.setData({businessType:i||o.BusinessType.TRAIN}),b.default.indexPV(this.data.businessType));case 4:case"end":return t.stop()}}),t,this)}))),function(){return e.apply(this,arguments)}),getBannerAndTabs:(t=i(s().mark((function t(){var e,a,i=this;return s().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return this.getLocalBottoms(),t.next=3,(0,n.getCityInfo)();case 3:return e=t.sent,a={ci:e&&e.id,longitude:e&&e.lng,latitude:e&&e.lat,versionName:"7.3.1"},t.abrupt("return",(0,r.default)("trafficApi.banner",{data:a,showLoading:!1,showCodeError:!1}).then((function(t){t&&t.data&&(t.data.topBannerList&&t.data.topBannerList.length?i.setData({bannerList:t.data.topBannerList}):i.setData({bannerList:o.defaultBanners}),t.data.bottomIconList&&i.checkBottomTabUpdate(t.data.bottomIconList))})).catch((function(){i.setData({bannerList:o.defaultBanners})})));case 6:case"end":return t.stop()}}),t,this)}))),function(){return t.apply(this,arguments)}),getLocalBottoms:function(){var t=f.getStorageSync("/traffic/bottom-tabs");this.setData({bottomTabs:t||o.defaultTabs})},checkBottomTabUpdate:function(t){var e=this;if(t.length!==this.data.bottomTabs.length)return this.setData({bottomTabs:t}),void d.default.set("/traffic/bottom-tabs",t);var a=!1;t.forEach((function(t,s){var i=e.data.bottomTabs[s];t.iconId!==i.iconId&&(a=!0)})),a&&this.setData({bottomTabs:t}),d.default.set("/traffic/bottom-tabs",t)},getActivityInfo:function(){var t=this;return(0,r.default)("trafficApi.activity",{data:{},showLoading:!1,showCodeError:!1}).then((function(e){e&&e.data&&t.setData({toolBoxList:(e.data.toolBoxList&&e.data.toolBoxList.length>3?e.data.toolBoxList.slice(0,3):e.data.toolBoxList)||[],salesSpecialAreaList:e.data.salesSpecialAreaList||[]})})).catch((function(t){console.log(t)}))},tabSelect:function(t){var e=t.currentTarget.dataset.type;e!==this.data.businessType&&(this.setData({businessType:e}),e===o.BusinessType.TRAIN?this.selectComponent("#tab-train").switchTab():e===o.BusinessType.FLIGHT&&this.selectComponent("#tab-flight").switchTab(),this.selectComponent("#tab-bus").switchTab(),e===o.BusinessType.TRAIN?(b.default.businessClick("火车票"),b.default.trainTabView()):e===o.BusinessType.FLIGHT?(b.default.businessClick("机票"),b.default.flightTabView()):e===o.BusinessType.BUS&&(b.default.businessClick("汽车票"),b.default.busTabView()))}});
},{isPage:true,isComponent:true,currentFile:'traffic-home/pages/index/index.js'});require("traffic-home/pages/index/index.js");